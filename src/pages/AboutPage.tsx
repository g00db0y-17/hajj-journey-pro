import { motion } from 'framer-motion';
import { Shield, Users, Award, Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const values = [
  { icon: Shield, title: 'Trust & Integrity', desc: 'Licensed and authorized Hajj operator. We prioritize transparency in every interaction.' },
  { icon: Users, title: 'Community First', desc: 'We serve pilgrims from diverse backgrounds, creating a supportive community throughout the journey.' },
  { icon: Award, title: '20+ Years Experience', desc: 'Decades of experience managing successful Hajj operations for thousands of satisfied pilgrims.' },
  { icon: Heart, title: 'Spiritual Focus', desc: 'We ensure every aspect of logistics is handled so you can focus solely on your worship.' },
];

export default function AboutPage() {
  const { settings } = useApp();

  return (
    <div>
      <section className="green-gradient text-primary-foreground py-20">
        <div className="container text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-primary-foreground/70 text-lg max-w-2xl mx-auto">
            Learn about our mission, values, and commitment to making your Hajj journey blessed and comfortable.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <div className="islamic-divider">
              <span className="text-secondary text-2xl">✦</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {settings.agencyName} was founded with a single mission: to help every Muslim fulfill their sacred obligation of Hajj with dignity, comfort, and spiritual enrichment. Over the past two decades, we have guided thousands of pilgrims through their sacred journey, earning their trust and gratitude.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-lg bg-card border"
              >
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center mb-4">
                  <v.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-accent/50 rounded-lg p-8 text-center">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              "To provide every pilgrim with a seamless, spiritually enriching Hajj experience through professional service, expert guidance, and heartfelt care — so they can focus entirely on their worship and return home transformed."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
