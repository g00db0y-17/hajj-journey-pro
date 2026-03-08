import { useParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, DollarSign, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

export default function PackageDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { packages } = useApp();
  const pkg = packages.find(p => p.id === id);

  if (!pkg) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-3xl font-bold mb-4 text-foreground">Package Not Found</h1>
          <Link to="/packages"><Button variant="outline">View All Packages</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="green-gradient text-primary-foreground py-16">
        <div className="container">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-primary-foreground/70 hover:text-primary-foreground mb-4 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">{pkg.name}</h1>
          <div className="flex items-center gap-6 text-primary-foreground/70">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {pkg.duration}</span>
            <span className="flex items-center gap-1"><DollarSign className="h-4 w-4" /> ${pkg.price.toLocaleString()} / person</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Package Details</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{pkg.description}</p>

              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Facilities Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.facilities.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 rounded-md bg-accent/50">
                    <CheckCircle className="h-5 w-5 text-secondary flex-shrink-0" />
                    <span className="text-sm text-foreground">{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-card border rounded-lg p-6 sticky top-20">
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground">Package Price</p>
                  <p className="text-4xl font-bold text-foreground">${pkg.price.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">per person</p>
                </div>
                <Link to={`/apply/${pkg.id}`}>
                  <Button variant="gold" size="lg" className="w-full mb-3">Apply Now</Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="w-full">Ask a Question</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
