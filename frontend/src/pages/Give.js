import { motion } from 'framer-motion';
import { Heart, DollarSign, Gift } from 'lucide-react';

const Give = () => {
  return (
    <div data-testid="give-page" className="pt-20">
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4"
          >
            Give
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-8 tracking-tight"
          >
            Generous Living
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl leading-relaxed text-muted-foreground"
          >
            Your generosity enables us to serve our community, support missions, and spread the gospel throughout Gurgaon and beyond.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-primary" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Support Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your gifts help us reach more people with the life-changing message of Jesus Christ.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <DollarSign className="text-primary" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Build Our Community</h3>
              <p className="text-muted-foreground leading-relaxed">
                Contributions support our facilities, programs, and initiatives that strengthen our church family.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Gift className="text-primary" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Impact Lives</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your generosity makes a real difference in the lives of individuals and families in need.
              </p>
            </div>
          </div>

          <div className="max-w-3xl mx-auto bg-secondary rounded-2xl p-8 md:p-12">
            <h2 className="font-heading font-bold text-3xl text-foreground mb-6 text-center">Ways to Give</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="font-semibold text-xl text-foreground mb-3">Online Giving</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Give securely online through our giving platform. You can set up one-time or recurring gifts.
                </p>
                <button className="bg-primary text-white px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-all btn-hover">
                  Give Online
                </button>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="font-semibold text-xl text-foreground mb-3">Bank Transfer</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You can transfer your gift directly to our church account.
                </p>
                <div className="bg-white rounded-lg p-6 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank Name:</span>
                    <span className="font-medium text-foreground">Contact church office</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account Number:</span>
                    <span className="font-medium text-foreground">Contact church office</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">IFSC Code:</span>
                    <span className="font-medium text-foreground">Contact church office</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-border pt-8">
                <h3 className="font-semibold text-xl text-foreground mb-3">In-Person</h3>
                <p className="text-muted-foreground leading-relaxed">
                  You can also give during our Sunday services. Offering boxes are available at the entrance and exit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl text-foreground mb-6">
            "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
          </h2>
          <p className="text-lg text-muted-foreground">2 Corinthians 9:7</p>
        </div>
      </section>
    </div>
  );
};

export default Give;