import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ArrowRight, 
  Play, 
  Globe, 
  Code, 
  TestTube, 
  Cpu, 
  Phone, 
  BarChart3,
  Shield,
  Clock,
  Award,
  Users,
  Github,
  FileText,
  Mail,
  Briefcase,
  Zap,
  Brain,
  Sparkles,
  Layers,
  Target,
  Rocket,
  Star,
  ChevronDown,
  MousePointer,
  Headphones,
  Activity,
  Database,
  Cloud,
  Lock,
  Wifi,
  MessageSquare
} from 'lucide-react';

// Enhanced Floating Orbs with better performance
const FloatingOrbs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="floating-orb w-96 h-96 bg-brand-primary/20 top-1/4 left-1/4 animate-float"></div>
      <div className="floating-orb w-64 h-64 bg-brand-secondary/20 top-3/4 right-1/4 animate-float-delayed"></div>
      <div className="floating-orb w-48 h-48 bg-brand-accent/15 top-1/2 right-1/3 animate-float"></div>
      <div className="morphing-blob absolute w-80 h-80 top-10 right-10 opacity-30"></div>
      <div className="morphing-blob absolute w-60 h-60 bottom-20 left-20 opacity-20"></div>
    </div>
  );
};

// Animated Background Grid with reduced opacity
const CyberGrid = () => {
  return (
    <div className="fixed inset-0 brand-grid opacity-20 pointer-events-none z-0"></div>
  );
};

// Enhanced Header with better animations
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'glass-card' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3 animate-fade-in-left">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary flex items-center justify-center animate-pulse-glow">
              <Zap className="text-white" size={20} />
            </div>
            <div className="text-2xl font-bold gradient-text font-space">VoiceFlow</div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 animate-fade-in-down">
            {['Features', 'How it Works', 'Enterprise', 'Docs'].map((item, index) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className={`text-readable-muted hover:text-white transition-all duration-300 relative group focus-ring rounded-lg px-3 py-2 animate-fade-in-down stagger-${index + 1}`}
              >
                {item}
                <span className="absolute -bottom-1 left-3 w-0 h-0.5 bg-gradient-to-r from-brand-primary to-brand-secondary transition-all duration-300 group-hover:w-[calc(100%-24px)]"></span>
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4 animate-fade-in-right">
            <button className="text-readable-muted hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-glass-white focus-ring">
              Sign In
            </button>
            <button className="btn-primary focus-ring">
              <span className="relative z-10">Get Started</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-glass-white transition-colors focus-ring"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 glass-card rounded-lg mt-2 animate-slide-down">
            <nav className="flex flex-col space-y-4 px-4">
              {['Features', 'How it Works', 'Enterprise', 'Docs'].map((item, index) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className={`text-readable-muted hover:text-white transition-colors py-2 focus-ring rounded animate-fade-in-up stagger-${index + 1}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="flex flex-col space-y-3 pt-4 border-t border-glass-border">
                <button className="text-readable-muted hover:text-white transition-colors text-left py-2 focus-ring rounded">Sign In</button>
                <button className="btn-primary focus-ring">
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Animated Voice Agent Demo Component
const VoiceAgentDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    {
      title: "Incoming Call",
      icon: <Phone className="text-brand-primary" size={24} />,
      description: "User initiates voice call",
      status: "active"
    },
    {
      title: "AI Processing",
      icon: <Brain className="text-brand-secondary" size={24} />,
      description: "Voice recognition & understanding",
      status: "processing"
    },
    {
      title: "API Integration",
      icon: <Zap className="text-brand-accent" size={24} />,
      description: "Connect to your systems",
      status: "connecting"
    },
    {
      title: "Smart Response",
      icon: <MessageSquare className="text-success" size={24} />,
      description: "Natural voice response",
      status: "responding"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Main Demo Container */}
      <div className="relative bg-gradient-to-br from-dark-bg/80 to-dark-bg/60 backdrop-blur-xl rounded-3xl border border-brand-primary/20 p-8 overflow-hidden">
        {/* Animated Border */}
        <div className="absolute inset-0 rounded-3xl">
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent opacity-20 animate-pulse"></div>
          <div className="absolute inset-[1px] rounded-3xl bg-gradient-to-br from-dark-bg/90 to-dark-bg/70"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full mb-4">
              <div className="w-2 h-2 bg-success rounded-full animate-ping"></div>
              <span className="text-sm text-readable font-medium">Live Demo</span>
            </div>
            <h3 className="text-2xl font-bold gradient-text mb-2">Voice Agent in Action</h3>
            <p className="text-readable-muted">Watch how our AI handles voice interactions</p>
          </div>

          {/* Flow Visualization */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`flex items-center space-x-4 p-4 rounded-2xl transition-all duration-500 ${
                  currentStep === index 
                    ? 'bg-gradient-to-r from-brand-primary/10 to-brand-secondary/10 border border-brand-primary/30 scale-105' 
                    : currentStep > index 
                      ? 'bg-success/5 border border-success/20' 
                      : 'bg-gray-800/20 border border-gray-700/30'
                }`}
              >
                {/* Step Icon */}
                <div className={`p-3 rounded-xl transition-all duration-300 ${
                  currentStep === index 
                    ? 'bg-brand-primary/20 animate-pulse-glow' 
                    : currentStep > index 
                      ? 'bg-success/20' 
                      : 'bg-gray-700/30'
                }`}>
                  {step.icon}
                </div>
                
                {/* Step Content */}
                <div className="flex-1">
                  <h4 className={`font-semibold transition-all duration-300 ${
                    currentStep === index ? 'text-brand-primary' : 'text-readable'
                  }`}>
                    {step.title}
                  </h4>
                  <p className="text-sm text-readable-muted">{step.description}</p>
                </div>
                
                {/* Status Indicator */}
                <div className="flex items-center space-x-2">
                  {currentStep === index && (
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  )}
                  {currentStep > index && (
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Connection Lines */}
          <div className="absolute left-8 top-32 bottom-8 w-0.5 bg-gradient-to-b from-brand-primary via-brand-secondary to-brand-accent opacity-30"></div>
          
          {/* Sound Wave Animation */}
          {currentStep === 0 && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-brand-primary rounded-full animate-bounce"
                  style={{
                    height: `${Math.random() * 20 + 10}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '0.6s'
                  }}
                ></div>
              ))}
            </div>
          )}

          {/* Processing Animation */}
          {currentStep === 1 && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-8 h-8 border-2 border-brand-secondary border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* API Connection Animation */}
          {currentStep === 2 && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex space-x-1">
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping"></div>
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
            </div>
          )}

          {/* Response Animation */}
          {currentStep === 3 && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center animate-pulse">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
          )}

          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`absolute w-1 h-1 bg-brand-primary rounded-full animate-float opacity-40`}
                style={{
                  left: `${20 + (i * 15)}%`,
                  top: `${30 + (i * 10)}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${3 + (i * 0.5)}s`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mt-6 w-full bg-gray-800/30 rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary transition-all duration-500 ease-out"
          style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
        ></div>
      </div>
      
      {/* Real-time Stats */}
      <div className="mt-4 flex justify-between text-xs text-readable-muted">
        <span>Response Time: {currentStep === 3 ? '< 500ms' : '...'}</span>
        <span>Step {currentStep + 1} of {steps.length}</span>
        <span>Status: {steps[currentStep]?.status || 'active'}</span>
      </div>
    </div>
  );
};

// Enhanced Hero Section with typewriter effect
const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const fullText = 'Voice AI Agents for Developers';

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 neural-bg opacity-40"
        style={{
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
        }}
      ></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Floating Badge */}
          <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 rounded-full mb-12 animate-scale-in-bounce">
            <Sparkles className="text-brand-primary animate-spin-slow" size={18} />
            <span className="text-sm text-readable font-medium">Powered by Advanced AI</span>
            <div className="w-2 h-2 bg-success rounded-full animate-ping"></div>
          </div>

          {/* Compact Hero Content with Integrated Demo */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left Side - Text Content */}
            <div className="text-left lg:text-left">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-space leading-tight">
                <span className="block gradient-text animate-fade-in-up stagger-1">
                  {typedText}
                  <span className="animate-blink">|</span>
                </span>
              </h1>

              <div className="animate-fade-in-up stagger-2 mb-8">
                <p className="text-lg md:text-xl text-readable mb-4 leading-relaxed">
                  The most <span className="gradient-text-static font-semibold">configurable API</span> to build leading voice AI products and scale phone operations.
                </p>
                <p className="text-base text-readable-muted">
                  Transform your business with intelligent voice interactions that feel natural and drive results.
                </p>
              </div>
              
              {/* Compact CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-3 mb-8">
                <button className="group btn-primary text-base px-8 py-3 focus-ring">
                  <span className="relative z-10 flex items-center justify-center">
                    Get Started Free
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={18} />
                  </span>
                </button>
                
                <button className="group btn-secondary text-base px-8 py-3 focus-ring">
                  <Play className="mr-2 group-hover:scale-110 transition-transform duration-300" size={18} />
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 text-sm text-readable-muted animate-fade-in-up stagger-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-ping"></div>
                  <span>&lt; 500ms Response</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-brand-primary rounded-full"></div>
                  <span>99.9% Uptime</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-brand-secondary rounded-full"></div>
                  <span>5min Setup</span>
                </div>
              </div>
            </div>

            {/* Right Side - Voice Agent Demo */}
            <div className="animate-fade-in-up stagger-5">
              <VoiceAgentDemo />
            </div>
          </div>

          {/* Enhanced Value Propositions */}
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-20 animate-fade-in-up stagger-6">
            <div className="readable-card p-6 rounded-2xl group">
              <Brain className="text-brand-primary mb-4 mx-auto icon-glow animate-bounce-gentle" size={32} />
              <h3 className="text-xl font-semibold mb-3 group-hover:gradient-text transition-all duration-300">
                Making voice AI simple and accessible
              </h3>
              <p className="text-readable-muted leading-relaxed text-sm">
                No complex setup or AI expertise required. Get started in minutes with our intuitive platform.
              </p>
            </div>
            <div className="readable-card p-6 rounded-2xl group">
              <Target className="text-brand-secondary mb-4 mx-auto icon-glow animate-bounce-gentle" size={32} />
              <h3 className="text-xl font-semibold mb-3 group-hover:gradient-text transition-all duration-300">
                Feels human. Moves the needle
              </h3>
              <p className="text-readable-muted leading-relaxed text-sm">
                Natural conversations that engage users and deliver measurable business outcomes.
              </p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle">
            <div className="flex flex-col items-center space-y-2">
              <span className="text-readable-light text-sm">Scroll to explore</span>
              <ChevronDown className="text-brand-primary" size={32} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};



// Enhanced How It Works section
const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  
  const steps = [
    {
      number: "01",
      title: "Choose your workflow",
      description: "Pick from 1000+ pre-built templates or create custom workflows with our intuitive drag-and-drop interface. No coding required.",
      icon: <Code className="text-brand-primary" size={48} />,
      features: ["1000+ Templates", "Drag & Drop Builder", "Custom Logic", "Visual Editor"],
      color: "from-brand-primary/20 to-brand-primary/5",
      stats: "5 min setup"
    },
    {
      number: "02", 
      title: "Integrate seamlessly",
      description: "Connect with your existing systems using our comprehensive APIs and SDKs. Support for all major platforms and frameworks.",
      icon: <Layers className="text-brand-secondary" size={48} />,
      features: ["REST APIs", "WebRTC Support", "Mobile SDKs", "Webhooks"],
      color: "from-brand-secondary/20 to-brand-secondary/5",
      stats: "99.9% uptime"
    },
    {
      number: "03",
      title: "Scale & optimize",
      description: "Monitor performance with real-time analytics, A/B test different approaches, and scale automatically as your business grows.",
      icon: <Rocket className="text-brand-accent" size={48} />,
      features: ["Real-time Analytics", "Auto Scaling", "A/B Testing", "Performance Insights"],
      color: "from-brand-accent/20 to-brand-accent/5",
      stats: "Millions of calls"
    }
  ];

  return (
    <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text font-space">
            How It Works
          </h2>
          <p className="text-xl text-readable max-w-3xl mx-auto leading-relaxed">
            Three simple steps to transform your voice AI experience and start engaging customers naturally
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`group cursor-pointer transition-all duration-500 animate-on-scroll stagger-${index + 1} ${
                activeStep === index ? 'scale-105' : 'hover:scale-102'
              }`}
              onMouseEnter={() => setActiveStep(index)}
            >
              <div className={`readable-card p-10 rounded-3xl h-full bg-gradient-to-br ${step.color} relative overflow-hidden`}>
                {/* Step Number */}
                <div className="text-7xl font-bold text-gray-700/50 mb-6 font-space">{step.number}</div>
                
                {/* Icon */}
                <div className={`mb-6 transition-all duration-300 ${
                  activeStep === index ? 'icon-glow animate-bounce-gentle' : 'icon-glow'
                }`}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <h3 className={`text-2xl font-semibold mb-4 transition-all duration-300 ${
                  activeStep === index ? 'gradient-text' : 'text-white'
                }`}>
                  {step.title}
                </h3>
                <p className="text-readable-muted mb-6 leading-relaxed">{step.description}</p>
                
                {/* Features */}
                <div className="space-y-3 mb-6">
                  {step.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <Star className={`transition-all duration-300 ${
                        activeStep === index ? 'text-brand-primary animate-spin-slow' : 'text-gray-500'
                      }`} size={16} />
                      <span className="text-sm text-readable-muted">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className={`inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full transition-all duration-300 ${
                  activeStep === index ? 'bg-brand-primary/10 border-brand-primary/30' : ''
                }`}>
                  <Activity className={`transition-all duration-300 ${
                    activeStep === index ? 'text-brand-primary' : 'text-gray-500'
                  }`} size={16} />
                  <span className={`text-sm font-medium transition-all duration-300 ${
                    activeStep === index ? 'text-brand-primary' : 'text-readable-light'
                  }`}>
                    {step.stats}
                  </span>
                </div>
                
                {/* Hover Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-brand-primary/5 to-brand-secondary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Enhanced Features Grid
const FeaturesGrid = () => {
  const features = [
    {
      icon: <Globe className="text-brand-primary" size={32} />,
      title: "Multilingual Support",
      description: "Support for 40+ languages with native accent recognition, real-time translation, and cultural context awareness.",
      stats: "40+ Languages",
      category: "Global"
    },
    {
      icon: <Code className="text-brand-secondary" size={32} />,
      title: "Developer-First API",
      description: "RESTful APIs with comprehensive SDKs, extensive documentation, and developer tools for rapid integration.",
      stats: "99.9% Uptime",
      category: "Technical"
    },
    {
      icon: <TestTube className="text-success" size={32} />,
      title: "Automated Testing",
      description: "Built-in testing framework for voice interactions with CI/CD integration and automated quality assurance.",
      stats: "Zero Downtime",
      category: "Quality"
    },
    {
      icon: <Cpu className="text-brand-accent" size={32} />,
      title: "Custom AI Models",
      description: "Integrate your own AI models and fine-tuned solutions for specialized use cases and industry-specific needs.",
      stats: "Custom Models",
      category: "AI"
    },
    {
      icon: <Phone className="text-brand-primary" size={32} />,
      title: "Function Calling",
      description: "Execute functions and API calls during conversations with real-time processing and seamless integrations.",
      stats: "Real-time",
      category: "Integration"
    },
    {
      icon: <BarChart3 className="text-brand-secondary" size={32} />,
      title: "A/B Testing",
      description: "Test different voice flows and optimize performance with advanced analytics and machine learning insights.",
      stats: "Smart Analytics",
      category: "Optimization"
    }
  ];

  return (
    <section id="features" className="py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text font-space">
            Powerful Features
          </h2>
          <p className="text-xl text-readable max-w-3xl mx-auto leading-relaxed">
            Everything you need to build, deploy, and scale voice AI applications that deliver exceptional user experiences
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`group readable-card p-8 rounded-3xl transition-all duration-500 animate-on-scroll stagger-${index + 1} hover:-translate-y-2`}
            >
              {/* Category Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-medium text-readable-light bg-glass-white px-3 py-1 rounded-full">
                  {feature.category}
                </span>
                <div className="icon-glow group-hover:animate-bounce-gentle">
                  {feature.icon}
                </div>
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-semibold mb-4 group-hover:gradient-text transition-all duration-300">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-readable-muted mb-6 leading-relaxed">{feature.description}</p>
              
              {/* Stats Badge */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center space-x-2 glass-card px-4 py-2 rounded-full group-hover:bg-brand-primary/10 group-hover:border-brand-primary/30 transition-all duration-300">
                  <div className="w-2 h-2 bg-brand-primary rounded-full animate-pulse"></div>
                  <span className="text-sm text-brand-primary font-medium">{feature.stats}</span>
                </div>
                <ArrowRight className="text-gray-500 group-hover:text-brand-primary group-hover:translate-x-1 transition-all duration-300" size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Enhanced Enterprise Trust Section
const EnterpriseTrust = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    uptime: 0,
    latency: 0,
    customers: 0,
    calls: 0
  });
  
  const stats = [
    { 
      key: 'uptime',
      value: "99.99%", 
      label: "Uptime Guarantee", 
      icon: <Clock className="text-brand-primary" size={24} />,
      description: "Enterprise SLA with 24/7 monitoring"
    },
    { 
      key: 'latency',
      value: "<500ms", 
      label: "Response Time", 
      icon: <Zap className="text-brand-secondary" size={24} />,
      description: "Lightning-fast voice processing"
    },
    { 
      key: 'customers',
      value: "10K+", 
      label: "Enterprise Customers", 
      icon: <Users className="text-success" size={24} />,
      description: "Trusted by industry leaders"
    },
    { 
      key: 'calls',
      value: "1B+", 
      label: "Calls Processed", 
      icon: <Phone className="text-brand-accent" size={24} />,
      description: "Proven at massive scale"
    }
  ];

  const certifications = [
    { name: "SOC 2 Type II", desc: "Security & Availability", icon: <Shield /> },
    { name: "HIPAA", desc: "Healthcare Compliance", icon: <Lock /> },
    { name: "PCI DSS", desc: "Payment Security", icon: <Award /> },
    { name: "GDPR", desc: "Data Protection", icon: <Database /> }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    const element = document.getElementById('enterprise-stats');
    if (element) observer.observe(element);
    
    return () => observer.disconnect();
  }, []);

  return (
    <section id="enterprise" className="py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text font-space">
            Enterprise Ready
          </h2>
          <p className="text-xl text-readable max-w-3xl mx-auto mb-8 leading-relaxed">
            Built for scale with enterprise-grade security, reliability, and compliance standards that meet the most demanding requirements
          </p>
          <div className="text-3xl font-semibold">
            <span className="cyber-text animate-glow">Reliable.</span>{' '}
            <span className="gradient-text-static">Scalable.</span>{' '}
            <span className="text-success animate-glow">Secure.</span>
          </div>
        </div>
        
        {/* Enhanced Stats */}
        <div id="enterprise-stats" className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`readable-card p-8 rounded-3xl transform transition-all duration-700 animate-on-scroll stagger-${index + 1} hover:scale-105 group`}
            >
              <div className="mb-6 flex justify-center">
                <div className="p-4 rounded-2xl bg-glass-white group-hover:bg-brand-primary/10 transition-all duration-300">
                  <div className="icon-glow group-hover:animate-pulse-glow">
                    {stat.icon}
                  </div>
                </div>
              </div>
              <div className="text-4xl font-bold gradient-text mb-2 font-space group-hover:animate-rubber-band">
                {stat.value}
              </div>
              <div className="text-white font-semibold mb-2">{stat.label}</div>
              <div className="text-readable-muted text-sm">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Enhanced Certifications */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {certifications.map((cert, index) => (
            <div key={index} className={`readable-card p-6 rounded-2xl group animate-on-scroll stagger-${index + 1}`}>
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 rounded-xl bg-glass-white group-hover:bg-brand-primary/10 transition-all duration-300">
                  <div className="text-brand-primary icon-glow">
                    {cert.icon}
                  </div>
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2 group-hover:gradient-text transition-all duration-300">
                {cert.name}
              </h3>
              <p className="text-sm text-readable-muted">{cert.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="glass-card p-12 rounded-3xl animate-on-scroll">
          <h3 className="text-3xl font-semibold mb-8 gradient-text-static">
            Trusted by Industry Leaders
          </h3>
          <p className="text-readable-muted mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of companies that rely on our platform for mission-critical voice AI applications
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 opacity-60">
            {Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className={`readable-card p-4 rounded-lg aspect-square flex items-center justify-center group animate-on-scroll stagger-${index + 1}`}>
                <div className="w-12 h-6 bg-gradient-to-r from-brand-primary to-brand-secondary rounded opacity-50 group-hover:opacity-80 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Enhanced Testimonial
const Testimonial = () => {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto animate-on-scroll">
        <div className="readable-card p-12 rounded-3xl text-center relative overflow-hidden">
          {/* Quote Icon */}
          <div className="absolute top-8 left-8 text-8xl text-brand-primary/20 font-serif animate-float">"</div>
          
          <blockquote className="text-2xl md:text-3xl font-medium text-readable mb-12 italic leading-relaxed relative z-10">
            "A key technical requirement was the ability to bring our own stack — VoiceFlow's 
            <span className="gradient-text-static font-semibold"> developer-friendly API-first approach</span> made this possible. 
            The results exceeded our expectations with <span className="text-success font-semibold">40% faster implementation</span> 
            and <span className="text-brand-primary font-semibold">99.9% uptime</span>."
          </blockquote>
          
          <div className="flex items-center justify-center space-x-6 relative z-10">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full flex items-center justify-center text-2xl font-bold text-white animate-pulse-glow">
                QT
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full opacity-30 animate-ping"></div>
            </div>
            <div className="text-left">
              <div className="font-semibold text-2xl text-glow mb-1">Quang Tran</div>
              <div className="text-readable-muted text-lg mb-2">CTO, FleetWorks</div>
              <div className="flex items-center space-x-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="text-cyber-yellow fill-current animate-pulse" size={18} />
                ))}
              </div>
            </div>
          </div>
          
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-brand-secondary/5 rounded-3xl"></div>
        </div>
      </div>
    </section>
  );
};

// Enhanced Integration Section
const IntegrationSection = () => {
  const integrationCategories = [
    {
      title: "Communication Platforms",
      icon: <MessageSquare className="text-brand-primary" size={48} />,
      description: "Connect with popular communication tools",
      tools: ["Twilio", "Zoom", "Teams", "Discord", "Slack"]
    },
    {
      title: "Development Tools",
      icon: <Code className="text-brand-secondary" size={48} />,
      description: "Integrate with your development workflow",
      tools: ["GitHub", "GitLab", "Jira", "Jenkins", "Docker"]
    },
    {
      title: "Analytics & Monitoring",
      icon: <BarChart3 className="text-brand-accent" size={48} />,
      description: "Track performance and gain insights",
      tools: ["Mixpanel", "Amplitude", "DataDog", "New Relic", "Grafana"]
    },
    {
      title: "Cloud Infrastructure",
      icon: <Cloud className="text-neon-pink" size={48} />,
      description: "Deploy on your preferred cloud platform",
      tools: ["AWS", "Google Cloud", "Azure", "Kubernetes", "Terraform"]
    }
  ];

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text font-space">
            Seamless Integrations
          </h2>
          <p className="text-xl text-readable mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect with <span className="gradient-text-static font-semibold">40+ popular tools</span> and platforms. 
            Build on the infrastructure you already know and trust.
          </p>
          <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 rounded-full">
            <Wifi className="text-brand-primary animate-pulse" size={20} />
            <span className="text-readable font-medium">5-minute setup • No code required</span>
          </div>
        </div>
        
        {/* Integration Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {integrationCategories.map((category, index) => (
            <div key={index} className={`readable-card p-8 rounded-3xl group animate-on-scroll stagger-${index + 1}`}>
              <div className="mb-6 icon-glow group-hover:animate-bounce-gentle">
                {category.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:gradient-text transition-all duration-300">
                {category.title}
              </h3>
              <p className="text-readable-muted mb-4 leading-relaxed">{category.description}</p>
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool, toolIndex) => (
                  <span key={toolIndex} className="text-xs bg-glass-white px-3 py-1 rounded-full text-readable-light">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Logo Grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-6">
          {Array.from({ length: 16 }).map((_, index) => (
            <div 
              key={index} 
              className={`readable-card p-4 rounded-2xl aspect-square flex items-center justify-center group transition-all duration-300 animate-on-scroll stagger-${index + 1} hover:scale-110`}
            >
              <div className="w-8 h-8 bg-gradient-to-r from-brand-primary to-brand-secondary rounded opacity-60 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Enhanced Footer
const Footer = () => {
  const footerLinks = {
    Product: ['Features', 'Pricing', 'Enterprise', 'Changelog', 'Roadmap'],
    Developers: ['Documentation', 'API Reference', 'SDKs', 'Status', 'Community'],
    Company: ['About', 'Careers', 'Contact', 'Blog', 'Press'],
    Resources: ['Help Center', 'Tutorials', 'Partners', 'Security', 'Privacy']
  };

  return (
    <footer className="relative py-20 px-4 sm:px-6 lg:px-8 border-t border-glass-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 mb-12">
          {/* Enhanced Brand Section */}
          <div className="md:col-span-2 animate-on-scroll">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary flex items-center justify-center animate-pulse-glow">
                <Zap className="text-white" size={24} />
              </div>
              <div className="text-3xl font-bold gradient-text font-space">VoiceFlow</div>
            </div>
            <p className="text-readable-muted mb-6 leading-relaxed">
              The most configurable API to build leading voice AI products and scale phone operations. 
              Trusted by thousands of developers worldwide.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: Github, label: 'GitHub' },
                { icon: Mail, label: 'Email' },
                { icon: FileText, label: 'Documentation' }
              ].map(({ icon: Icon, label }, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="p-3 rounded-xl readable-card hover:cyber-card transition-all duration-300 group focus-ring"
                  aria-label={label}
                >
                  <Icon className="text-readable-muted group-hover:text-brand-primary transition-colors" size={20} />
                </a>
              ))}
            </div>
          </div>
          
          {/* Enhanced Links Sections */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <div key={category} className={`animate-on-scroll stagger-${categoryIndex + 1}`}>
              <h3 className="font-semibold mb-6 text-glow text-lg">{category}</h3>
              <ul className="space-y-4">
                {links.map((link, linkIndex) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className={`text-readable-muted hover:text-white transition-all duration-300 hover:translate-x-1 transform inline-block focus-ring rounded px-1 py-1 animate-fade-in-up stagger-${linkIndex + 1}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Enhanced Bottom Section */}
        <div className="border-t border-glass-border pt-8 flex flex-col md:flex-row justify-between items-center animate-on-scroll">
          <div className="text-readable-muted mb-4 md:mb-0">
            © 2024 VoiceFlow. All rights reserved. Built with ❤️ for developers.
          </div>
          <div className="flex items-center space-x-6 text-sm">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link, index) => (
              <a 
                key={link}
                href="#" 
                className={`text-readable-muted hover:text-white transition-colors focus-ring rounded px-2 py-1 animate-fade-in-left stagger-${index + 1}`}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component with enhanced scroll animations
const App = () => {
  useEffect(() => {
    // Enhanced scroll animations with Intersection Observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          
          // Add staggered animations for child elements
          const staggeredElements = entry.target.querySelectorAll('[class*="stagger-"]');
          staggeredElements.forEach((el, index) => {
            setTimeout(() => {
              el.classList.add('in-view');
            }, index * 100);
          });
        }
      });
    }, observerOptions);

    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });

    // Parallax effect for background elements
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax-bg');
      
      parallaxElements.forEach(el => {
        const speed = el.dataset.speed || 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg text-white font-inter relative overflow-x-hidden">
      {/* Background Elements */}
      <FloatingOrbs />
      <CyberGrid />
      
      {/* Main Content */}
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <HowItWorks />
        <FeaturesGrid />
        <EnterpriseTrust />
        <Testimonial />
        <IntegrationSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;