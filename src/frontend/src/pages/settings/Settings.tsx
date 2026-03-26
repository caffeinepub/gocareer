import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";

interface NotifSetting {
  id: string;
  label: string;
  desc: string;
  enabled: boolean;
}

export function SettingsPage() {
  const { profile } = useAppContext();
  const { clear } = useInternetIdentity();
  const [isClearingData, setIsClearingData] = useState(false);

  const [notifications, setNotifications] = useState<NotifSetting[]>([
    {
      id: "new_jobs",
      label: "New Job Alerts",
      desc: "Get notified when new jobs match your profile",
      enabled: true,
    },
    {
      id: "app_updates",
      label: "Application Updates",
      desc: "Updates on your application status",
      enabled: true,
    },
    {
      id: "messages",
      label: "New Messages",
      desc: "Notify when employers send you messages",
      enabled: true,
    },
    {
      id: "interview",
      label: "Interview Reminders",
      desc: "Reminders before scheduled interviews",
      enabled: false,
    },
    {
      id: "weekly",
      label: "Weekly Digest",
      desc: "Weekly summary of your job search activity",
      enabled: false,
    },
  ]);

  const [privacy, setPrivacy] = useState([
    {
      id: "profile_visible",
      label: "Public Profile",
      desc: "Allow employers to find your profile",
      enabled: true,
    },
    {
      id: "resume_visible",
      label: "Resume Visibility",
      desc: "Share resume with matched employers",
      enabled: true,
    },
    {
      id: "analytics",
      label: "Usage Analytics",
      desc: "Help us improve with anonymous usage data",
      enabled: false,
    },
  ]);

  const toggleNotif = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, enabled: !n.enabled } : n)),
    );
  };

  const togglePrivacy = (id: string) => {
    setPrivacy((prev) =>
      prev.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)),
    );
  };

  const handleClearData = async () => {
    setIsClearingData(true);
    localStorage.removeItem("gocareer_applied_jobs");
    await new Promise((r) => setTimeout(r, 800));
    setIsClearingData(false);
    clear();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your account preferences
        </p>
      </div>

      {/* Account */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Account</CardTitle>
          <CardDescription className="text-xs">
            Your account information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm font-medium text-foreground">Name</p>
              <p className="text-xs text-muted-foreground">
                {profile?.name || "Not set"}
              </p>
            </div>
          </div>
          <Separator />
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm font-medium text-foreground">Location</p>
              <p className="text-xs text-muted-foreground">
                {profile?.location || "Not set"}
              </p>
            </div>
          </div>
          <Separator />
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm font-medium text-foreground">
                Account Type
              </p>
              <p className="text-xs text-muted-foreground">
                Candidate (Internet Identity)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Notifications</CardTitle>
          <CardDescription className="text-xs">
            Choose what you want to be notified about
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.map((n, i) => (
            <div key={n.id}>
              {i > 0 && <Separator className="mb-4" />}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label
                    htmlFor={`notif-${n.id}`}
                    className="text-sm font-medium cursor-pointer"
                  >
                    {n.label}
                  </Label>
                  <p className="text-xs text-muted-foreground">{n.desc}</p>
                </div>
                <Switch
                  id={`notif-${n.id}`}
                  data-ocid={`settings.notif_${n.id}.switch`}
                  checked={n.enabled}
                  onCheckedChange={() => toggleNotif(n.id)}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Privacy */}
      <Card className="shadow-card border-0">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Privacy</CardTitle>
          <CardDescription className="text-xs">
            Control your data and visibility
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {privacy.map((p, i) => (
            <div key={p.id}>
              {i > 0 && <Separator className="mb-4" />}
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label
                    htmlFor={`priv-${p.id}`}
                    className="text-sm font-medium cursor-pointer"
                  >
                    {p.label}
                  </Label>
                  <p className="text-xs text-muted-foreground">{p.desc}</p>
                </div>
                <Switch
                  id={`priv-${p.id}`}
                  data-ocid={`settings.priv_${p.id}.switch`}
                  checked={p.enabled}
                  onCheckedChange={() => togglePrivacy(p.id)}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card
        className="shadow-card border-0"
        style={{ borderColor: "oklch(0.58 0.22 29 / 0.3)", borderWidth: 1 }}
      >
        <CardHeader>
          <CardTitle
            className="text-sm font-semibold flex items-center gap-2"
            style={{ color: "oklch(0.50 0.20 29)" }}
          >
            <AlertTriangle size={15} />
            Danger Zone
          </CardTitle>
          <CardDescription className="text-xs">
            Irreversible actions for your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-foreground">Sign Out</p>
              <p className="text-xs text-muted-foreground">
                Sign out of your current session
              </p>
            </div>
            <Button
              data-ocid="settings.sign_out.button"
              variant="outline"
              size="sm"
              onClick={clear}
              className="h-8"
            >
              Sign Out
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-foreground">
                Clear App Data
              </p>
              <p className="text-xs text-muted-foreground">
                Reset your local data and sign out
              </p>
            </div>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  data-ocid="settings.clear_data.delete_button"
                  variant="outline"
                  size="sm"
                  className="h-8"
                  style={{
                    borderColor: "oklch(0.58 0.22 29 / 0.5)",
                    color: "oklch(0.50 0.20 29)",
                  }}
                >
                  Clear Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent data-ocid="settings.clear_data.dialog">
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will clear all your local GoCareer data (saved jobs,
                    preferences) and sign you out. Your profile on the
                    blockchain will remain intact.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel data-ocid="settings.clear_data.cancel_button">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    data-ocid="settings.clear_data.confirm_button"
                    onClick={handleClearData}
                    style={{
                      background: "oklch(0.58 0.22 29)",
                      color: "white",
                    }}
                    disabled={isClearingData}
                  >
                    {isClearingData ? (
                      <>
                        <Loader2 size={14} className="mr-1.5 animate-spin" />
                        Clearing…
                      </>
                    ) : (
                      "Yes, Clear Data"
                    )}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <footer className="text-center text-xs text-muted-foreground pb-4">
        &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
