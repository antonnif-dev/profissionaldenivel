'use client';
import { useProfessional } from './gate';
import { ProfileForm } from './profile';
export function ProfilePanel(){const {profile}=useProfessional();return <ProfileForm profile={profile}/>;}
