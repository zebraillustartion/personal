
import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import AuroraBackground from './components/AuroraBackground';
import SlideCard from './components/SlideCard';
import SlideControls from './components/SlideControls';
import SuperheroTransformation from './components/SuperheroTransformation';
import IntroContent from './components/IntroContent';
import BrainOpeningAnimation from './components/BrainOpeningAnimation';
import SectionOneIntro from './components/SectionOneIntro';
import MindsetShiftSlide from './components/MindsetShiftSlide';
import AiCapabilitySlide from './components/AiCapabilitySlide';
import AiVsHumanSlide from './components/AiVsHumanSlide';
import AiCapabilitiesComparisonSlide from './components/AiCapabilitiesComparisonSlide';
import RobotBoxAnimation from './components/RobotBoxAnimation';
import AiCapabilityMapSlide from './components/AiCapabilityMapSlide';
import LlmIntroductionSlide from './components/LlmIntroductionSlide';
import AigcIntroductionSlide from './components/AigcIntroductionSlide';
import AigcEditingSlide from './components/AigcEditingSlide';
import AgentIntroductionSlide from './components/AgentIntroductionSlide';
import AiWorkflowSlide from './components/AiWorkflowSlide';
import ThinkingBulbAnimation from './components/ThinkingBulbAnimation';
import PromptEngineeringSlide from './components/PromptEngineeringSlide';
import AdvancedPromptSlide from './components/AdvancedPromptSlide';
import PromptFrameworksSlide from './components/PromptFrameworksSlide';
import PromptEngineeringDeepDiveSlide from './components/PromptEngineeringDeepDiveSlide';
import PromptAdvancedTechniquesSlide from './components/PromptAdvancedTechniquesSlide';
import ExpectationManagementSlide from './components/ExpectationManagementSlide';
import AiOptimizationSlide from './components/AiOptimizationSlide';
import AiInnovationSummarySlide from './components/AiInnovationSummarySlide';
import AiDirectionSlide from './components/AiDirectionSlide';
import AiInsightPrinciplesSlide from './components/AiInsightPrinciplesSlide';
import AiCheatSheetSlide from './components/AiCheatSheetSlide';
import FloatingLogosAnimation from './components/FloatingLogosAnimation';
import LlmToolsSlide from './components/LlmToolsSlide';
import AigcToolsSlide from './components/AigcToolsSlide';
import AgentToolsSlide from './components/AgentToolsSlide';
import NewsResourcesSlide from './components/NewsResourcesSlide';
import PracticalCasesSlide from './components/PracticalCasesSlide';
import NewsStreamAnimation from './components/NewsStreamAnimation';
import AiInformationMatrixSlide from './components/AiInformationMatrixSlide';
import InsightResourcesSlide from './components/InsightResourcesSlide';
import ClosingSlide from './components/ClosingSlide';
import { SlideData } from './types';

// Slide Configuration
const slides: SlideData[] = [
  {
    id: '001',
    type: 'cover',
    // Use React Fragment to handle multi-line styling specifically
    title: (
      <>
        <span className="block">成为AI</span>
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-orange-500">
          超级用户
        </span>
      </>
    ),
    subtitle: '如何更好的使用ai',
    customVisual: <SuperheroTransformation />
  },
  {
    id: '002',
    type: 'document',
    title: '前言', // Used for accessibility or if we add a small header later
    content: <IntroContent />
  },
  {
    id: '003',
    type: 'section',
    title: '应该让AI做什么',
    customVisual: <BrainOpeningAnimation />
  },
  {
    id: '004',
    type: 'document',
    title: '生成式AI介绍',
    content: <SectionOneIntro />
  },
  {
    id: '005',
    type: 'document',
    title: '思维转变',
    content: <MindsetShiftSlide />
  },
  {
    id: '007',
    type: 'document', // Using document type for flexible layout
    title: 'AI是如何“拥有能力”的',
    content: <AiCapabilitySlide />
  },
  {
    id: '008',
    type: 'document',
    title: 'AI与人类能力的差别',
    content: <AiVsHumanSlide />
  },
  {
    id: '009',
    type: 'document',
    title: 'AI的能力边界',
    content: <AiCapabilitiesComparisonSlide />
  },
  {
    id: '010',
    type: 'section',
    title: 'AI是怎么做到的',
    customVisual: <RobotBoxAnimation />
  },
  {
    id: '011',
    type: 'document',
    title: 'AI的能力地图',
    content: <AiCapabilityMapSlide />
  },
  {
    id: '012',
    type: 'document',
    title: 'LLM介绍',
    content: <LlmIntroductionSlide />
  },
  {
    id: '013',
    type: 'document',
    title: 'AIGC介绍',
    content: <AigcIntroductionSlide />
  },
  {
    id: '014',
    type: 'document',
    title: 'AIGC编辑模型突破',
    content: <AigcEditingSlide />
  },
  {
    id: '015',
    type: 'document',
    title: 'Agent介绍',
    content: <AgentIntroductionSlide />
  },
  {
    id: '016',
    type: 'document',
    title: 'AI工作流实例',
    content: <AiWorkflowSlide />
  },
  {
    id: '017',
    type: 'section',
    title: 'AI怎么用',
    customVisual: <ThinkingBulbAnimation />
  },
  {
    id: '018',
    type: 'document',
    title: 'Prompt工程思维',
    content: <PromptEngineeringSlide />
  },
  {
    id: '019',
    type: 'document',
    title: 'Prompt进阶技巧',
    content: <AdvancedPromptSlide />
  },
  {
    id: '020',
    type: 'document',
    title: 'Prompt常用框架',
    content: <PromptFrameworksSlide />
  },
  {
    id: '021',
    type: 'document',
    title: 'Prompt工程实战',
    content: <PromptEngineeringDeepDiveSlide />
  },
  {
    id: '022',
    type: 'document',
    title: 'Prompt进阶技巧',
    content: <PromptAdvancedTechniquesSlide />
  },
  {
    id: '023',
    type: 'document',
    title: '预期管理',
    content: <ExpectationManagementSlide />
  },
  {
    id: '024',
    type: 'document',
    title: 'AI 优化与迭代',
    content: <AiOptimizationSlide />
  },
  {
    id: '025',
    type: 'document',
    title: '小结：AI与创新',
    content: <AiInnovationSummarySlide />
  },
  {
    id: '026',
    type: 'document',
    title: '找到AI赋能的方向',
    content: <AiDirectionSlide />
  },
  {
    id: '027',
    type: 'document',
    title: '洞察需求的原则',
    content: <AiInsightPrinciplesSlide />
  },
  {
    id: '028',
    type: 'document',
    title: 'AI使用速查表',
    content: <AiCheatSheetSlide />
  },
  {
    id: '029',
    type: 'section',
    title: '去哪用AI？',
    customVisual: <FloatingLogosAnimation />
  },
  {
    id: '031',
    type: 'document',
    title: 'LLM 工具库',
    content: <LlmToolsSlide />
  },
  {
    id: '032',
    type: 'document',
    title: 'AIGC 工具库',
    content: <AigcToolsSlide />
  },
  {
    id: '033',
    type: 'document',
    title: 'Agent 工具库',
    content: <AgentToolsSlide />
  },
  {
    id: '034',
    type: 'section',
    title: '跟上AI节奏',
    customVisual: <NewsStreamAnimation />
  },
  {
    id: '035',
    type: 'document',
    title: 'AI信息矩阵',
    content: <AiInformationMatrixSlide />
  },
  {
    id: '036',
    type: 'document',
    title: '新闻信息资源',
    content: <NewsResourcesSlide />
  },
  {
    id: '037',
    type: 'document',
    title: '实操案例资源',
    content: <PracticalCasesSlide />
  },
  {
    id: '038',
    type: 'document',
    title: '洞察展望资源',
    content: <InsightResourcesSlide />
  },
  {
    id: '039',
    type: 'document',
    title: '结语',
    content: <ClosingSlide />
  }
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev < slides.length - 1 ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* 1. Background Layer */}
      <AuroraBackground />

      {/* 2. Content Layer */}
      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode='wait'>
          <SlideCard 
            key={currentIndex} 
            slide={slides[currentIndex]} 
          />
        </AnimatePresence>
      </div>

      {/* 3. Controls Layer */}
      <SlideControls 
        current={currentIndex} 
        total={slides.length} 
        onNext={nextSlide} 
        onPrev={prevSlide}
      />
    </div>
  );
}
