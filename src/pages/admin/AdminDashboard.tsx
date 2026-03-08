import { Package, FileText, Clock, CheckCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function AdminDashboard() {
  const { packages, applications } = useApp();
  const pending = applications.filter(a => a.status === 'pending').length;
  const approved = applications.filter(a => a.status === 'approved').length;

  const stats = [
    { label: 'Total Packages', value: packages.length, icon: Package, color: 'bg-accent text-secondary' },
    { label: 'Applications', value: applications.length, icon: FileText, color: 'bg-accent text-secondary' },
    { label: 'Pending', value: pending, icon: Clock, color: 'bg-accent text-secondary' },
    { label: 'Approved', value: approved, icon: CheckCircle, color: 'bg-accent text-secondary' },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className="bg-card border rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground">{s.label}</span>
              <div className={`w-10 h-10 rounded-full ${s.color} flex items-center justify-center`}>
                <s.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border rounded-lg p-6">
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">Recent Applications</h2>
        {applications.length === 0 ? (
          <p className="text-muted-foreground text-sm">No applications yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Name</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Package</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-2 font-medium text-muted-foreground">Date</th>
                </tr>
              </thead>
              <tbody>
                {applications.slice(-5).reverse().map(app => {
                  const pkg = packages.find(p => p.id === app.packageId);
                  const name = app.data['fullName'] || app.data[Object.keys(app.data)[0]] || 'Unknown';
                  return (
                    <tr key={app.id} className="border-b last:border-0">
                      <td className="py-3 px-2 text-foreground">{name}</td>
                      <td className="py-3 px-2 text-muted-foreground">{pkg?.name || 'Unknown'}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          app.status === 'approved' ? 'bg-accent text-foreground' :
                          app.status === 'rejected' ? 'bg-destructive/10 text-destructive' :
                          'bg-secondary/20 text-secondary-foreground'
                        }`}>{app.status}</span>
                      </td>
                      <td className="py-3 px-2 text-muted-foreground">{new Date(app.createdAt).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
