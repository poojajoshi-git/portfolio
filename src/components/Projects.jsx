import React, { useState } from 'react';
import { X } from 'lucide-react';
import TiltCard from './TiltCard';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'docgen',
      title: 'DocGenAI — Clinical Document Intelligence Engine',
      subtitle: 'Saama Technologies',
      category: 'FastAPI & AI Integration',
      desc: 'A production FastAPI platform that uses LLMs to draft clinical trial protocols and Clinical Study Reports (CSRs), cutting medical writing turnaround time. Built with dynamic Jinja SQL query generation, multi-tenant data isolation, and full RBAC — deployed as Dockerized microservices with automated audit logging for regulatory compliance.',
      tech: ['FastAPI', 'Python', 'Jinja SQL', 'PostgreSQL', 'Docker'],
      details: [
        'LLM-powered document generation for clinical protocols and CSRs with engineered prompts and structured output.',
        'Dynamic SQL query generation using Jinja SQL for flexible, tenant-scoped data retrieval.',
        'Tenant-based data isolation and robust Role-Based Access Control (RBAC).',
        'Automated audit trail logging for all CRUD operations ensuring regulatory compliance.',
        'Comprehensive unit and integration test coverage achieving high reliability.'
      ]
    },
    {
      id: 'scale',
      title: 'SCALE — Unified Clinical Data Ingestion Platform',
      subtitle: 'Saama Technologies',
      category: 'Data Pipeline & Orchestration',
      desc: 'A scalable clinical data ingestion platform that unifies fragmented EDC and CTMS sources into analytics-ready datasets. Custom Python adapters pull data from Oracle Inform EDC, Veeva CTMS/EDC, REDCap Cloud, Medrio, and IBM CD — orchestrated through Apache Airflow DAGs with Source-to-Target Mappings (STTM), landing in S3 and Amazon Redshift.',
      tech: ['Apache Airflow', 'Python', 'Docker', 'AWS S3', 'Redshift'],
      details: [
        'Adapters Developed: IBM CD, Oracle Inform EDC, Veeva CTMS, Veeva EDC, REDCap Cloud, Medrio.',
        'Implemented Directed Acyclic Graphs (DAGs) in Apache Airflow for robust task orchestration, retries, and failure alerting.',
        'Applied Source-to-Target Mappings (STTM) on raw data for seamless transformations into analytics schemas.',
        'Containerized processing workflows using Docker and integrated with CI/CD deployment pipelines.',
        'Landed transformed data in AWS S3 and Amazon Redshift for downstream reporting and analysis.'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 lg:py-28 px-6 max-w-7xl mx-auto space-y-12">
      <SectionHeading label="projects" title="Featured Engineering Projects" desc="Enterprise-grade systems engineered with precision and scalability." />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <TiltCard key={p.id} className="bg-white dark:bg-darkcard border border-gray-200 dark:border-gray-700 rounded-2xl p-8 space-y-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-forest/10 dark:bg-accent/10 text-forest dark:text-accent text-xs font-mono font-semibold">{p.category}</span>
                <span className="font-mono text-xs text-gray-500">{p.subtitle}</span>
              </div>
              <h3 className="text-2xl font-bold">{p.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{p.desc}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {p.tech.map((t, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 rounded font-mono text-xs">{t}</span>
                ))}
              </div>
            </div>
            <button onClick={() => setSelectedProject(p)} className="w-full py-3 rounded-xl bg-forest text-offwhite dark:bg-accent dark:text-charcoal font-semibold text-sm hover:opacity-95 hover:scale-[1.02] transition-all duration-300">
              View Architecture & Details
            </button>
          </TiltCard>
        ))}
      </div>

      {/* Fullscreen Overlay Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto animate-fade-in min-h-screen">
          <div className="bg-white dark:bg-darkcard max-w-2xl w-full rounded-2xl p-8 border border-gray-200 dark:border-gray-700 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in m-auto">
            <button onClick={() => setSelectedProject(null)} className="absolute top-6 right-6 text-gray-400 hover:text-white font-mono text-lg">
              <X className="w-6 h-6" />
            </button>
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-forest/10 dark:bg-accent/10 text-forest dark:text-accent text-xs font-mono font-semibold">{selectedProject.category}</span>
              <h3 className="text-2xl font-bold">{selectedProject.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{selectedProject.desc}</p>
              <h4 className="font-bold text-sm pt-2">Key Engineering Features:</h4>
              <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1">
                {selectedProject.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}