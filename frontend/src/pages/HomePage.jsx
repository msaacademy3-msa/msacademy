import { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { NoticeTicker } from '../components/NoticeTicker';
import { StatsAndMotto } from '../components/StatsAndMotto';
import { BranchesSection } from '../components/BranchesSection';
import { AcademicsSection } from '../components/AcademicsSection';
import { CampusShowcase } from '../components/CampusShowcase';
import { CampusLifeAndSocial } from '../components/CampusLifeAndSocial';
import { AdmissionsSection } from '../components/AdmissionsSection';
import { AdmissionModal } from '../components/AdmissionModal';
import { Footer } from '../components/Footer';
import { api } from '../lib/api';

export function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(undefined);
  const [selectedBranch, setSelectedBranch] = useState(undefined);
  const [homeData, setHomeData] = useState({
    settings: null,
    notices: [],
    activities: [],
  });

  useEffect(() => {
    let active = true;
    api
      .getHomeData()
      .then((data) => {
        if (active && data) {
          setHomeData({
            settings: data.settings || null,
            notices: Array.isArray(data.notices) ? data.notices : [],
            activities: Array.isArray(data.activities) ? data.activities : [],
          });
        }
      })
      .catch(() => {
        // Fallback defaults render smoothly if backend isn't running yet
      });
    return () => {
      active = false;
    };
  }, []);

  const openAdmission = ({ grade, branch } = {}) => {
    if (grade) setSelectedGrade(grade);
    if (branch) setSelectedBranch(branch);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-academy-alabaster text-academy-ink">
      <Navbar onOpenAdmission={() => openAdmission()} settings={homeData.settings} />
      <main>
        <HeroSection onOpenAdmission={() => openAdmission()} settings={homeData.settings} />
        <NoticeTicker notices={homeData.notices} />
        <StatsAndMotto />
        <BranchesSection
          onSelectBranchInquiry={(branch) => openAdmission({ branch })}
        />
        <AcademicsSection
          onSelectGradeInquiry={(grade) => openAdmission({ grade })}
          notices={homeData.notices}
        />
        <CampusShowcase />
        <CampusLifeAndSocial
          activities={homeData.activities}
          settings={homeData.settings}
        />
        <AdmissionsSection
          selectedGrade={selectedGrade}
          selectedBranch={selectedBranch}
          settings={homeData.settings}
        />
      </main>
      <Footer settings={homeData.settings} />
      <AdmissionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultGrade={selectedGrade}
        defaultBranch={selectedBranch}
        settings={homeData.settings}
      />
    </div>
  );
}
