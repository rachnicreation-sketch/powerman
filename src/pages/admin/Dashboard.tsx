import { useAdminData } from "@/hooks/useAdminData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, Bell, Settings, ArrowUpRight, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const { jobs, partners, announcements, services } = useAdminData();

  const stats = [
    { title: "Offres Actives", value: jobs.length, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10", path: "/admin/jobs" },
    { title: "Partenaires", value: partners.length, icon: Users, color: "text-orange-500", bg: "bg-orange-500/10", path: "/admin/partners" },
    { title: "Annonces", value: announcements.length, icon: Bell, color: "text-green-500", bg: "bg-green-500/10", path: "/admin/announcements" },
    { title: "Services", value: services.length, icon: Settings, color: "text-purple-500", bg: "bg-purple-500/10", path: "/admin/services" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-display leading-tight">Bonjour, Administrateur</h2>
        <p className="text-muted-foreground mt-1">Voici un résumé de l'activité sur le site Powerman Congo.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link key={stat.title} to={stat.path}>
            <Card className="hover:border-primary/50 transition-all group flex flex-col h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={cn("p-2 rounded-sm", stat.bg)}>
                  <stat.icon className={cn("h-4 w-4", stat.color)} />
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="text-3xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1 flex items-center">
                  <TrendingUp className="h-3 w-3 mr-1 text-green-500" /> +0% par rapport au mois dernier
                </p>
                <div className="mt-4 flex items-center text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Gérer <ArrowUpRight className="ml-1 h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Offres d'emploi récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {jobs.slice(0, 5).map(job => (
                <div key={job.id} className="flex items-center justify-between p-3 border border-border rounded-sm bg-muted/20">
                  <div>
                    <p className="font-bold text-sm">{job.title}</p>
                    <p className="text-xs text-muted-foreground">{job.location} • {job.date}</p>
                  </div>
                  <Badge variant="outline" className="text-[10px]">{job.ref}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Dernières Annonces</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {announcements.slice(0, 5).map(ann => (
                <div key={ann.id} className="p-3 border border-border rounded-sm bg-muted/20 space-y-1">
                  <div className="flex justify-between">
                    <p className="font-bold text-sm">{ann.title}</p>
                    <span className="text-[10px] text-muted-foreground">{ann.date}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{ann.content}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
