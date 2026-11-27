'use client';
import {useLocalRecords} from '../evolution/local';
import {validPerformance,validExperiment,type Performance,type Experiment} from './model';
export const usePerformance=()=>useLocalRecords<Performance>('performance_records',validPerformance);
export const useExperiments=()=>useLocalRecords<Experiment>('performance_experiments',validExperiment);
