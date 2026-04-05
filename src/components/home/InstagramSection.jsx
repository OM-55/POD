import { Camera } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InstagramSection() {
  const posts = [
    { id: 1, img: '/insta_1.png' },
    { id: 2, img: '/insta_2.png' },
    { id: 3, img: '/insta_3.png' },
    { id: 4, img: '/insta_1.png' },
    { id: 5, img: '/insta_2.png' },
  ];

  return (
    <section className="instagram-section py-32 border-t border-[var(--border)] overflow-hidden">
      <div className="container mx-auto px-6 text-center mb-16">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <span className="text-[var(--accent)] font-bold tracking-[0.3em] uppercase text-xs mb-4 block drop-shadow-sm">Social Community</span>
          <h2 className="text-4xl lg:text-6xl font-extrabold mb-6 tracking-tight">Follow Our Journey</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-10 max-w-xl mx-auto font-medium">Join our global community and tag #PODSTORE for a chance to be featured in our upcoming looks.</p>
          <a 
            href="https://instagram.com/podstore" 
            target="_blank" 
            rel="noopener noreferrer"
            className="secondary-btn inline-flex items-center gap-3 px-8 py-4 font-bold text-lg"
          >
            <Camera size={22} className="text-[var(--accent)]" /> 
            @podstore
          </a>
        </motion.div>
      </div>

      <div className="insta-grid-wrapper overflow-x-auto overflow-y-hidden pb-8 scrollbar-hide px-4">
        <div className="flex gap-6 min-w-max">
          {posts.map((post) => (
            <motion.div 
               key={post.id}
               whileHover={{ y: -10, scale: 1.02 }}
               className="insta-card relative cursor-pointer group"
            >
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center pointer-events-none">
                 <Camera size={40} className="text-white transform scale-90 group-hover:scale-100 transition-transform duration-500" />
              </div>
              <div className="w-64 h-64 lg:w-80 lg:h-80 bg-[var(--bg-secondary)] overflow-hidden rounded-2xl shadow-sm">
                 <img 
                    src={post.img} 
                    alt={`Instagram Post ${post.id}`} 
                    className="w-full h-full object-cover filter brightness-[0.98]" 
                 />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .instagram-section {
          background: linear-gradient(180deg, transparent, var(--bg-secondary) 100%);
          position: relative;
        }
        .container {
          max-width: 1280px;
          margin: 0 auto;
        }
        .insta-grid-wrapper::-webkit-scrollbar { display: none; }
        .insta-grid-wrapper { -ms-overflow-style: none; scrollbar-width: none; }
        .insta-card {
           box-shadow: var(--shadow-sm); transition: 0.5s;
        }
        .insta-card img {
          transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .insta-card:hover img {
           transform: scale(1.1);
        }
      `}} />
    </section>
  );
}
