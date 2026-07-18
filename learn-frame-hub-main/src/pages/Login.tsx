import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const card = cardRef.current;
    
    if (!container || !card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(50px)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = 'rotateX(5deg) rotateY(-5deg) translateZ(0px)';
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      let success = false;
      
      if (isRegister) {
        success = await register(name, email, password);
        if (success) {
          toast({ title: 'Account created successfully!' });
          navigate('/');
        } else {
          toast({ title: 'Registration failed', description: 'Please try again' });
        }
      } else {
        success = await login(email, password);
        if (success) {
          toast({ title: 'Welcome back!' });
          navigate('/');
        } else {
          toast({ title: 'Login failed', description: 'Invalid credentials' });
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg);
          }
          50% {
            transform: translateY(-20px) rotateX(180deg) rotateY(180deg);
          }
        }
        
        .cube-1, .cube-2, .cube-3 {
          width: 60px;
          height: 60px;
        }
        
        .cube-1:before, .cube-2:before, .cube-3:before {
          content: '';
          position: absolute;
          top: -30px;
          left: 30px;
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, rgba(255, 193, 7, 0.05), rgba(255, 193, 7, 0.2));
          border: 1px solid rgba(255, 193, 7, 0.1);
          transform: rotateX(90deg);
        }
        
        .cube-1:after, .cube-2:after, .cube-3:after {
          content: '';
          position: absolute;
          top: 30px;
          left: 60px;
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, rgba(255, 193, 7, 0.05), rgba(255, 193, 7, 0.15));
          border: 1px solid rgba(255, 193, 7, 0.1);
          transform: rotateY(90deg);
        }
        
        @media (max-width: 480px) {
          .login-card {
            width: 90% !important;
            padding: 30px 20px !important;
            margin: 20px;
          }
          
          .cube-1, .cube-2, .cube-3 {
            width: 40px !important;
            height: 40px !important;
          }
        }
      `}</style>
      
      <div className="min-h-screen overflow-hidden" style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: 'linear-gradient(135deg, #f8f9fa 0%, #fff3cd 100%)'
      }}>
        <div 
          ref={containerRef}
          className="flex justify-center items-center min-h-screen relative"
          style={{ perspective: '1000px' }}
        >
          <div 
            ref={cardRef}
            className="login-card relative z-10 transition-transform duration-300 hover:-translate-y-2"
            style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '40px',
              width: '400px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.5)',
              transform: 'rotateX(5deg) rotateY(-5deg)'
            }}
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                {isRegister ? 'Create Account' : 'Welcome'}
              </h1>
              <p className="text-gray-600 text-sm">
                {isRegister ? 'Sign up to start learning' : 'Sign in to continue learning'}
              </p>
            </div>
            
            <form onSubmit={handleSubmit}>
              {isRegister && (
                <div className="relative mb-6">
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required={isRegister}
                    className="w-full py-4 text-base text-gray-800 border-0 border-b-2 border-gray-300 outline-none bg-transparent transition-colors duration-300 focus:border-yellow-400"
                  />
                  <label 
                    htmlFor="name" 
                    className={`absolute left-0 text-base text-gray-500 pointer-events-none transition-all duration-300 ${
                      name ? '-top-5 text-xs text-yellow-400' : 'top-4'
                    }`}
                  >
                    Full Name
                  </label>
                </div>
              )}
              
              <div className="relative mb-6">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full py-4 text-base text-gray-800 border-0 border-b-2 border-gray-300 outline-none bg-transparent transition-colors duration-300 focus:border-yellow-400"
                />
                <label 
                  htmlFor="email" 
                  className={`absolute left-0 text-base text-gray-500 pointer-events-none transition-all duration-300 ${
                    email ? '-top-5 text-xs text-yellow-400' : 'top-4'
                  }`}
                >
                  Email Address
                </label>
              </div>
              
              <div className="relative mb-6">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full py-4 text-base text-gray-800 border-0 border-b-2 border-gray-300 outline-none bg-transparent transition-colors duration-300 focus:border-yellow-400"
                  onFocus={(e) => e.target.parentElement!.style.transform = 'translateZ(10px)'}
                  onBlur={(e) => e.target.parentElement!.style.transform = 'translateZ(0px)'}
                />
                <label 
                  htmlFor="password" 
                  className={`absolute left-0 text-base text-gray-500 pointer-events-none transition-all duration-300 ${
                    password ? '-top-5 text-xs text-yellow-400' : 'top-4'
                  }`}
                >
                  Password
                </label>
              </div>
              
              {!isRegister && (
                <div className="mb-6 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-2">Demo Accounts:</p>
                  <p className="text-xs">Admin: admin@admin.com / admin123</p>
                  <p className="text-xs">User: user@demo.com / user123</p>
                </div>
              )}
              
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 text-white border-0 rounded-lg text-base font-semibold cursor-pointer transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: isLoading 
                    ? 'linear-gradient(135deg, #e0a800 0%, #cc9a00 100%)'
                    : 'linear-gradient(135deg, #ffc107 0%, #ffb300 100%)',
                  boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)'
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 193, 7, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 193, 7, 0.3)';
                }}
              >
                {isLoading ? 'Please wait...' : (isRegister ? 'Create Account' : 'Sign In')}
              </button>
              
              <div className="text-center mt-5 text-gray-600 text-sm">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button 
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-yellow-400 font-semibold hover:underline"
                >
                  {isRegister ? 'Sign in' : 'Create account'}
                </button>
              </div>
            </form>
          </div>
          
          <div className="absolute w-full h-full pointer-events-none">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`absolute border border-yellow-200 cube-${i}`}
                style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(45deg, rgba(255, 193, 7, 0.1), rgba(255, 193, 7, 0.3))',
                  transformStyle: 'preserve-3d',
                  animation: `float 6s ease-in-out infinite`,
                  animationDelay: `${(i - 1) * 2}s`,
                  ...(i === 1 && { top: '20%', left: '10%' }),
                  ...(i === 2 && { top: '60%', right: '15%' }),
                  ...(i === 3 && { bottom: '20%', left: '20%' })
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;