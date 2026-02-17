import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCoachAnalytics, type AnalyticsEvent } from '@/lib/firestore';
import { TrendingUp, Users, Link as LinkIcon, AlertCircle } from 'lucide-react';

interface AnalyticsDashboardProps {
  coachId: string;
}

interface AnalyticsStats {
  invitesGenerated: number;
  invitesUsed: number;
  athletesLinked: number;
  invitesExpired: number;
}

export function AnalyticsDashboard({ coachId }: AnalyticsDashboardProps) {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [stats, setStats] = useState<AnalyticsStats>({
    invitesGenerated: 0,
    invitesUsed: 0,
    athletesLinked: 0,
    invitesExpired: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [coachId]);

  const loadAnalytics = async () => {
    setIsLoading(true);
    try {
      const analyticsEvents = await getCoachAnalytics(coachId);
      setEvents(analyticsEvents);

      // Calculate stats
      const newStats: AnalyticsStats = {
        invitesGenerated: analyticsEvents.filter((e) => e.eventType === 'invite_generated').length,
        invitesUsed: analyticsEvents.filter((e) => e.eventType === 'invite_used').length,
        athletesLinked: analyticsEvents.filter((e) => e.eventType === 'athlete_linked').length,
        invitesExpired: analyticsEvents.filter((e) => e.eventType === 'invite_expired').length,
      };
      setStats(newStats);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Invites Generated</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.invitesGenerated}</div>
            <p className="text-xs text-muted-foreground">Total codes created</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Invites Used</CardTitle>
            <LinkIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.invitesUsed}</div>
            <p className="text-xs text-muted-foreground">
              {stats.invitesGenerated > 0
                ? `${Math.round((stats.invitesUsed / stats.invitesGenerated) * 100)}% usage rate`
                : 'No invites yet'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Athletes Linked</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.athletesLinked}</div>
            <p className="text-xs text-muted-foreground">Successfully connected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired Codes</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.invitesExpired}</div>
            <p className="text-xs text-muted-foreground">Unused & expired</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-4">No activity yet</p>
          ) : (
            <div className="space-y-3">
              {events.slice(0, 10).map((event) => (
                <div
                  key={event.id}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex-shrink-0">
                      {event.eventType === 'invite_generated' && (
                        <TrendingUp className="h-5 w-5 text-blue-600" />
                      )}
                      {event.eventType === 'invite_used' && (
                        <LinkIcon className="h-5 w-5 text-green-600" />
                      )}
                      {event.eventType === 'athlete_linked' && (
                        <Users className="h-5 w-5 text-teal-600" />
                      )}
                      {event.eventType === 'invite_expired' && (
                        <AlertCircle className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        {event.eventType === 'invite_generated' && 'Invite code generated'}
                        {event.eventType === 'invite_used' && 'Invite code used'}
                        {event.eventType === 'athlete_linked' && 'Athlete connected'}
                        {event.eventType === 'invite_expired' && 'Invite code expired'}
                      </p>
                      <p className="text-xs text-gray-500">
                        {event.metadata.code && `Code: ${event.metadata.code}`}
                        {event.metadata.athleteId && ` • Athlete ID: ${event.metadata.athleteId}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {new Date(event.timestamp).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
