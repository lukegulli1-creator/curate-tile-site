import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';

export default function FeaturedProjects() {
  const projects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  if (projects.length === 0) return null;

  return (
    <section className="bg-foreground text-primary-foreground py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-body text-[11px] tracking-[0.2em] uppercase opacity-40 block mb-3">
              [07] Featured Projects
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-normal tracking-[0.04em]">
              Where Materials
              <br />
              Meet Architecture
            </h2>
          </div>
          <Link
            to="/gallery"
            className="hidden md:flex items-center gap-3 font-body text-[12px] tracking-[0.15em] uppercase opacity-60 hover:opacity-100 transition-opacity"
          >
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="group"
            >
              <Link to="/gallery">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-heading text-xl md:text-2xl font-normal text-white tracking-[0.03em]">
                      {project.title}
                    </h3>
                    <p className="font-body text-[12px] text-white/80 tracking-[0.1em] uppercase mt-1">
                      {project.location} {project.year && `— ${project.year}`}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <Link
          to="/gallery"
          className="md:hidden flex items-center gap-3 font-body text-[12px] tracking-[0.15em] uppercase opacity-60 hover:opacity-100 transition-opacity mt-8 justify-center"
        >
          <span>View All Projects</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
