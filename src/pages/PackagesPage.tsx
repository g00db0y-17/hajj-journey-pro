import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ChevronRight, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

export default function PackagesPage() {
  const { packages } = useApp();

  return (
    <div>
      {/* Header */}
      <section className="green-gradient text-primary-foreground py-20">
        <div className="container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Hajj Packages</h1>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Explore our carefully crafted packages designed to make your Hajj journey comfortable and spiritually fulfilling.
          </p>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card rounded-lg border overflow-hidden hover:shadow-xl transition-all group"
              >
                <div className="green-gradient p-6 text-primary-foreground relative">
                  {pkg.featured && (
                    <span className="absolute top-4 right-4 gold-gradient text-foreground text-xs font-bold px-3 py-1 rounded-full">
                      Popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-bold mb-1">{pkg.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-primary-foreground/70">
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {pkg.duration}</span>
                    <span className="flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" /> From ${pkg.price.toLocaleString()}</span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{pkg.description}</p>
                  <ul className="space-y-2 mb-6">
                    {pkg.facilities.slice(0, 5).map((f, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" /> {f}
                      </li>
                    ))}
                    {pkg.facilities.length > 5 && (
                      <li className="text-sm text-secondary font-medium">+{pkg.facilities.length - 5} more facilities</li>
                    )}
                  </ul>
                  <div className="flex gap-2">
                    <Link to={`/packages/${pkg.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">Details</Button>
                    </Link>
                    <Link to={`/apply/${pkg.id}`} className="flex-1">
                      <Button variant="gold" className="w-full">Apply Now <ChevronRight className="h-4 w-4" /></Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
