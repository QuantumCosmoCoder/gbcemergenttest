import { motion } from 'framer-motion';
import { Users, Heart, BookOpen, MapPin } from 'lucide-react';

const About = () => {
  return (
    <div data-testid="about-page" className="pt-20">
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm font-medium tracking-wide uppercase text-muted-foreground mb-4"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-8 tracking-tight"
          >
            About Gurgaon Bible Church
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl leading-relaxed text-muted-foreground"
          >
            We are a community of believers committed to following Jesus together, growing in faith, and serving Gurgaon with the love of Christ.
          </motion.p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <img
                src="https://images.unsplash.com/photo-1653003956303-22a1e422a2ea?w=800"
                alt="Worship service"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading font-bold text-4xl text-foreground mb-6">Our Mission</h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                Our mission is to make Jesus known to everyone, everywhere. We believe that the gospel transforms lives, and we're passionate about sharing that good news with our city and beyond.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We're committed to creating a welcoming community where people can encounter God, grow in their faith, and discover their purpose.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="font-heading font-bold text-4xl text-foreground mb-6">What We Believe</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-xl text-foreground mb-2">The Bible</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We believe the Bible is God's inspired Word, our ultimate authority for faith and life.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-foreground mb-2">Jesus Christ</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We believe Jesus is the Son of God who died for our sins and rose from the dead, offering salvation to all who believe.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-xl text-foreground mb-2">Grace & Faith</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We believe salvation is a gift of God's grace, received through faith in Jesus Christ alone.
                  </p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://images.unsplash.com/photo-1738937541345-4407f6fec8e1?w=800"
                alt="Bible study"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These values guide everything we do as a church community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-primary" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Community</h3>
              <p className="text-muted-foreground leading-relaxed">
                We believe life is better together. We encourage authentic relationships and mutual support.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="text-primary" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Biblical Truth</h3>
              <p className="text-muted-foreground leading-relaxed">
                We are committed to teaching and living by the timeless truths found in God's Word.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-primary" size={32} />
              </div>
              <h3 className="font-heading font-semibold text-2xl text-foreground mb-4">Compassion</h3>
              <p className="text-muted-foreground leading-relaxed">
                We serve others with the love of Christ, both within our church and in our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-24 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <MapPin className="mx-auto mb-6 text-primary" size={48} />
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-6">
            Located in Gurgaon
          </h2>
          <p className="text-xl leading-relaxed text-muted-foreground mb-8">
            We're proud to serve the Gurgaon community and welcome people from all backgrounds and walks of life. Our church is a place where you can come as you are and experience the transforming love of Jesus.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;