import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Lock, Mail, User } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';

const StudentSignupPage = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/login?role=student');
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="iiit-section">
        <div className="iiit-container max-w-3xl">
          <div className="iiit-card p-8 md:p-10">
            <p className="iiit-subtitle mb-2">Student Registration</p>
            <h1 className="iiit-heading mb-6">Create Account for IIITU Classroom</h1>

            <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input icon={CreditCard} placeholder="Enrollment Number" />
              <Input icon={User} placeholder="Full Name" />
              <Input icon={Mail} type="email" placeholder="Institute Email" />
              <Input icon={Lock} type="password" placeholder="Password" />

              <div className="md:col-span-2 mt-2">
                <Button type="submit" variant="secondary" className="w-full">
                  Register and Continue
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentSignupPage;
