import Text "mo:core/Text";
import Time "mo:core/Time";
import List "mo:core/List";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Outcall "http-outcalls/outcall";

actor {
  type JobType = {
    #fullTime;
    #partTime;
    #contract;
    #remote;
  };

  type ExperienceLevel = {
    #junior;
    #mid;
    #senior;
    #lead;
  };

  type ApplicationStatus = {
    #applied;
    #interview;
    #offer;
    #rejected;
  };

  type UserProfile = {
    name : Text;
    location : Text;
    skills : [Text];
    experienceLevel : ExperienceLevel;
    jobPreferences : [JobType];
    bio : Text;
    resumeFileId : ?Text;
    onboardingComplete : Bool;
    resumeUploaded : Bool;
  };

  type JobListing = {
    title : Text;
    company : Text;
    location : Text;
    country : Text;
    jobType : JobType;
    salaryRange : Text;
    description : Text;
    requiredSkills : [Text];
    postedAt : Int;
    employer : Principal;
  };

  type Application = {
    jobId : Text;
    candidate : Principal;
    status : ApplicationStatus;
    appliedAt : Int;
    notes : Text;
  };

  type Message = {
    sender : Principal;
    content : Text;
    timestamp : Int;
  };

  type Conversation = {
    participants : [Principal];
    messages : [Message];
  };

  type AIDeepDiveResult = {
    matchScore : Nat;
    skillGaps : [Text];
    improvementTips : [Text];
  };

  module JobListing {
    public func compare(a : JobListing, b : JobListing) : Order.Order {
      switch (Text.compare(a.title, b.title)) {
        case (#equal) { Text.compare(a.company, b.company) };
        case (order) { order };
      };
    };
  };

  module Application {
    public func compare(a : Application, b : Application) : Order.Order {
      Text.compare(a.jobId, b.jobId);
    };
  };

  module Principal {
    public func compare(p1 : Principal, p2 : Principal) : Order.Order {
      p1.toBlob().compare(p2.toBlob());
    };
  };

  module PrincipalText {
    public func compare(
      a : (Principal, Text),
      b : (Principal, Text),
    ) : Order.Order {
      switch (Principal.compare(a.0, b.0)) {
        case (#equal) { Text.compare(a.1, b.1) };
        case (order) { order };
      };
    };
  };

  let accessControlState = AccessControl.initState();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let jobListings = Map.empty<Text, JobListing>();
  let applications = Map.empty<(Principal, Text), Application>();
  let conversations = Map.empty<Text, Conversation>();

  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Required profile management functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Legacy function - redirects to saveCallerUserProfile
  public shared ({ caller }) func createOrUpdateProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create or update profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Legacy function - redirects to getUserProfile
  public query ({ caller }) func getProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func postJob(jobId : Text, listing : JobListing) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can post jobs");
    };

    // Verify the employer field matches the caller
    if (listing.employer != caller) {
      Runtime.trap("Unauthorized: Cannot post job on behalf of another user");
    };

    jobListings.add(jobId, listing);
  };

  public query ({ caller }) func getJob(jobId : Text) : async ?JobListing {
    // Anyone can view individual jobs (including guests)
    jobListings.get(jobId);
  };

  public query ({ caller }) func getAllJobs() : async [JobListing] {
    // Anyone can browse all jobs (including guests)
    jobListings.values().toArray().sort();
  };

  public shared ({ caller }) func applyToJob(jobId : Text, notes : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can apply to jobs");
    };

    // Verify job exists
    switch (jobListings.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?job) {
        // Prevent applying to own job
        if (job.employer == caller) {
          Runtime.trap("Cannot apply to your own job posting");
        };
      };
    };

    let application : Application = {
      jobId;
      candidate = caller;
      status = #applied;
      appliedAt = Time.now();
      notes;
    };
    applications.add((caller, jobId), application);
  };

  public query ({ caller }) func getApplicationsForJob(jobId : Text) : async [Application] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view applications");
    };

    // Verify the caller is the employer who posted the job
    switch (jobListings.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?job) {
        if (job.employer != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: Only the job employer can view applications");
        };
      };
    };

    applications.values().toArray().filter(
      func(app) {
        app.jobId == jobId;
      }
    ).sort(
      func(a, b) {
        PrincipalText.compare((a.candidate, a.jobId), (b.candidate, b.jobId));
      }
    );
  };

  public shared ({ caller }) func sendMessage(conversationId : Text, recipients : [Principal], content : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };

    // Verify caller is a participant in existing conversation
    switch (conversations.get(conversationId)) {
      case (?existing) {
        let isParticipant = existing.participants.find(
          func(p) { p == caller }
        );
        switch (isParticipant) {
          case (null) {
            Runtime.trap("Unauthorized: You are not a participant in this conversation");
          };
          case (?_) {};
        };
      };
      case (null) {
        // New conversation - verify caller is in recipients
        let isInRecipients = recipients.find(
          func(p) { p == caller }
        );
        switch (isInRecipients) {
          case (null) {
            Runtime.trap("Unauthorized: You must be a participant in the conversation");
          };
          case (?_) {};
        };
      };
    };

    let message : Message = {
      sender = caller;
      content;
      timestamp = Time.now();
    };

    let conversation = switch (conversations.get(conversationId)) {
      case (null) {
        {
          participants = recipients;
          messages = [message];
        };
      };
      case (?existing) {
        {
          participants = existing.participants;
          messages = existing.messages.concat([message]);
        };
      };
    };

    conversations.add(conversationId, conversation);
  };

  public query ({ caller }) func getConversation(conversationId : Text) : async Conversation {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view conversations");
    };

    switch (conversations.get(conversationId)) {
      case (null) { 
        Runtime.trap("Conversation not found");
      };
      case (?conv) {
        // Verify caller is a participant
        let isParticipant = conv.participants.find(
          func(p) { p == caller }
        );
        switch (isParticipant) {
          case (null) {
            if (not AccessControl.isAdmin(accessControlState, caller)) {
              Runtime.trap("Unauthorized: You are not a participant in this conversation");
            };
          };
          case (?_) {};
        };
        conv;
      };
    };
  };

  public shared ({ caller }) func aiDeepDive(jobId : Text, resumeText : Text) : async AIDeepDiveResult {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can use AI Deep Dive");
    };

    // Verify job exists
    switch (jobListings.get(jobId)) {
      case (null) {
        Runtime.trap("Job not found");
      };
      case (?_) {};
    };

    // TODO: Implement actual HTTP outcall to AI service
    // For now, return mock data
    {
      matchScore = 75;
      skillGaps = ["Advanced TypeScript", "Cloud Architecture"];
      improvementTips = ["Consider taking an online course in cloud computing", "Build more projects showcasing TypeScript skills"];
    };
  };

  public query ({ caller }) func getAllJobIds() : async [Text] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access all job IDs");
    };
    jobListings.keys().toArray();
  };

  public query ({ caller }) func transform(input : Outcall.TransformationInput) : async Outcall.TransformationOutput {
    // Transform function for HTTP outcalls - no authorization needed as it's called by the system
    Outcall.transform(input);
  };
};
