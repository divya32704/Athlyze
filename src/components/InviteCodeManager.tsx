import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { generateInviteCode, getCoachInviteCodes, type InviteCode } from "@/lib/firestore";
import { Copy, Check, RefreshCw } from "lucide-react";

import { collection, query as buildQuery, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { getAuth } from "firebase/auth";

interface InviteCodeManagerProps {
  coachId: string;
}

export function InviteCodeManager({ coachId }: InviteCodeManagerProps) {
  const [inviteCodes, setInviteCodes] = useState<InviteCode[]>([]);
  const [maxUses, setMaxUses] = useState(1);
  const [expirationDays, setExpirationDays] = useState(7);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadInviteCodes();
  }, [coachId]);

  const loadInviteCodes = async () => {
    setIsRefreshing(true);
    try {
      const authInstance = getAuth();
      const uid = authInstance.currentUser?.uid;
      if (!uid) throw new Error("Not authenticated");

      const q = buildQuery(
        collection(db, "inviteCodes"),
        where("createdBy", "==", uid),
        where("isActive", "==", true),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setInviteCodes(data as InviteCode[]);
    } catch (error: any) {
      console.error("Error loading invite codes:", error?.code ?? error, error?.message ?? error);
      setInviteCodes([]);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleGenerateCode = async () => {
    setIsLoading(true);
    try {
      const authInstance = getAuth();
      const uid = authInstance.currentUser?.uid;
      const effectiveCoachId = coachId || uid;
      if (!effectiveCoachId) throw new Error("Not authenticated");

      await generateInviteCode(effectiveCoachId, maxUses, expirationDays);
      await loadInviteCodes();
    } catch (error: any) {
      console.error("Error generating invite code:", error?.code ?? error, error?.message ?? error);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = async (code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Invite Code Manager</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Generation Form */}
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-sm font-medium">Max Uses</label>
              <Input
                type="number"
                min="1"
                value={maxUses}
                onChange={(e) => setMaxUses(parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Expires In (days)</label>
              <Input
                type="number"
                min="1"
                value={expirationDays}
                onChange={(e) => setExpirationDays(parseInt(e.target.value))}
              />
            </div>
            <div className="flex items-end">
              <Button onClick={handleGenerateCode} disabled={isLoading} className="w-full">
                {isLoading ? "Generating..." : "Generate Code"}
              </Button>
            </div>
          </div>

          {/* Active Codes List */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium">Active Codes</h3>
              <Button onClick={loadInviteCodes} variant="outline" size="sm" disabled={isRefreshing}>
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              </Button>
            </div>
            <div className="space-y-2">
              {inviteCodes.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No active invite codes. Generate one above.
                </p>
              ) : (
                inviteCodes.map((invite) => (
                  <div
                    key={invite.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div className="flex-1">
                      <code className="font-mono font-bold text-lg">{invite.code}</code>
                      <div className="text-xs text-gray-500 mt-1">
                        Uses: {invite.usedCount}/{invite.maxUses} | Expires:{" "}
                        {new Date(invite.expiresAt).toLocaleDateString()}
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => copyToClipboard(invite.code)}>
                      {copiedCode === invite.code ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
