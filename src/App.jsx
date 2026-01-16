import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import StatsCounter from './components/Stats/StatsCounter';
import ProjectPreview from './components/ProjectPreview/ProjectPreview';
import SkillsProgress from './components/Skills/SkillsProgress';
import ExperienceTimeline from './components/Experience/ExperienceTimeline';
import Testimonials from './components/Testimonials/Testimonials';
import ContactForm from './components/Contact/ContactForm';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import BackToTop from './components/BackToTop/BackToTop';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import Certificates from './components/Certificates/Certificates';
import SkillsRadar from './components/SkillsRadar/SkillsRadar';
import PrintButton from './components/PrintButton/PrintButton';
import ShareButtons from './components/ShareButtons/ShareButtons';
import Skills3D from './components/Skills3D/Skills3D';
import BlobCursor from './components/BlobCursor/BlobCursor';
import GitHubStats from './components/GitHubStats/GitHubStats';
import VideoIntro from './components/VideoIntro/VideoIntro';
import EasterEggs from './components/EasterEggs/EasterEggs';
import './styles/index.css';
import './styles/print.css';

function App() {
  return (
    <>
      <LoadingScreen />
      <BlobCursor />
      <EasterEggs />

      <div className="relative">
        <ScrollProgress />
        <Navigation />

        <main>
          <Hero />

          <StatsCounter />

          <ProjectPreview />

          <Certificates />

          <SkillsProgress />

          <SkillsRadar />

          <Skills3D />

          <ExperienceTimeline />

          <Testimonials />

          <GitHubStats />

          <VideoIntro />

        {/* About Section */}
        <section id="about" className="section-container">
          <div className="max-w-6xl mx-auto">
            <div className="glass-effect p-12 rounded-2xl mb-8">
              <h2 className="text-5xl font-bold mb-6 text-center">
                <span className="gradient-text">About Me</span>
              </h2>
              <p className="text-xl text-gray-300 mb-6 text-center">
                IT Professional specializing in Cloud Infrastructure, Enterprise Networking, and ERP Systems
              </p>
              <p className="text-gray-400 leading-relaxed mb-8 text-center max-w-3xl mx-auto">
                With a Master's degree in Computer Applications and hands-on experience as an Associate Software Engineer at Nathcorp Pvt. Ltd.,
                I bring expertise in Microsoft Azure, Cisco networking, and SAP MM. Currently based in Ranchi, Jharkhand,
                I'm passionate about building scalable cloud solutions and optimizing enterprise systems.
              </p>

              {/* Skills Grid */}
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                {/* Cloud Skills */}
                <div className="glass-effect p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-technical-cool mb-4">☁️ Cloud Computing</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400">• Microsoft Azure (AZ-900)</p>
                    <p className="text-sm text-gray-400">• Virtual Machines</p>
                    <p className="text-sm text-gray-400">• Active Directory</p>
                    <p className="text-sm text-gray-400">• Disaster Recovery</p>
                    <p className="text-sm text-gray-400">• Network Security</p>
                  </div>
                </div>

                {/* Networking Skills */}
                <div className="glass-effect p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-innovative-purple mb-4">🌐 Networking</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400">• CCNA Certified</p>
                    <p className="text-sm text-gray-400">• OSPF, EIGRP Routing</p>
                    <p className="text-sm text-gray-400">• VLANs & Switching</p>
                    <p className="text-sm text-gray-400">• ACLs, NAT/PAT</p>
                    <p className="text-sm text-gray-400">• DHCP, DNS</p>
                  </div>
                </div>

                {/* SAP Skills */}
                <div className="glass-effect p-6 rounded-xl">
                  <h3 className="text-xl font-bold text-strategic-blue mb-4">📦 SAP MM</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-400">• Master Data Management</p>
                    <p className="text-sm text-gray-400">• Procure-to-Pay (P2P)</p>
                    <p className="text-sm text-gray-400">• Inventory Management</p>
                    <p className="text-sm text-gray-400">• MIRO (Invoice Verification)</p>
                    <p className="text-sm text-gray-400">• Contract Management</p>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <h3 className="text-2xl font-bold mb-4 text-center">🏆 Certifications</h3>
                <div className="flex flex-wrap gap-4 justify-center">
                  <span className="px-6 py-3 bg-gradient-to-r from-technical-cool/20 to-technical-cool/10 border border-technical-cool/30 rounded-full text-sm text-gray-300">
                    AZ-900: Microsoft Azure Fundamentals
                  </span>
                  <span className="px-6 py-3 bg-gradient-to-r from-innovative-purple/20 to-innovative-purple/10 border border-innovative-purple/30 rounded-full text-sm text-gray-300">
                    CCNA
                  </span>
                </div>
              </div>

              {/* Contact */}
              <div className="mt-8 pt-8 border-t border-white/10 text-center">
                <p className="text-gray-400 mb-4">📍 Ranchi, Jharkhand | 📧 rajeshalda844@gmail.com | 📱 +91-8292701044</p>
              </div>
            </div>

            {/* About This Portfolio */}
            <div className="glass-effect p-8 rounded-2xl text-center mb-12">
              <h3 className="text-2xl font-bold mb-4">
                <span className="gradient-text">About This Portfolio</span>
              </h3>
              <p className="text-gray-400 mb-6">
                Built with modern web technologies to create an interactive, engaging experience.
                This portfolio showcases my technical skills and professional journey!
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300">React</span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300">Three.js</span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300">Framer Motion</span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300">Tailwind CSS</span>
                <span className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300">Vite</span>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p className="mb-2">© 2025 Rajesh Alda - IT Professional</p>
          <p className="mb-4">Azure Cloud Engineer | CCNA Certified | SAP MM Specialist</p>
          <p className="text-xs">Built with React, Three.js, Framer Motion & Tailwind CSS</p>
        </div>
      </footer>

        {/* Back to Top Button */}
        <BackToTop />

        {/* Print Button */}
        <PrintButton />

        {/* Share Buttons */}
        <ShareButtons />
      </div>
    </>
  );
}

export default App;
