import { promises as fs } from 'fs';
import path from 'path';

export type CommunityMemory = {
  id: string;
  name: string;
  city: string;
  memory: string;
  createdAt: string;
};

export type DistributorApplication = {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  businessType: string;
  region: string;
  goals: string;
  createdAt: string;
};

const dataDirectory = path.join(process.cwd(), 'data');
const communityFile = path.join(dataDirectory, 'community.json');
const distributorFile = path.join(dataDirectory, 'distributors.json');

const defaultCommunityMemories: CommunityMemory[] = [
  {
    id: 'memory-1',
    name: 'Aisha',
    city: 'Ilorin',
    memory: 'The first biscuit I ever bought after school. The crunch still feels like home.',
    createdAt: '2024-01-15T09:00:00.000Z',
  },
  {
    id: 'memory-2',
    name: 'Tunde',
    city: 'Lagos',
    memory: 'My mum always kept a pack in the kitchen. Okin meant comfort and celebration.',
    createdAt: '2024-01-18T12:30:00.000Z',
  },
  {
    id: 'memory-3',
    name: 'Nneka',
    city: 'Ibadan',
    memory: 'Still the same golden taste I remember from childhood—only better, because it’s back.',
    createdAt: '2024-01-22T07:45:00.000Z',
  },
];

async function ensureDataDirectory() {
  await fs.mkdir(dataDirectory, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  await ensureDataDirectory();

  try {
    const fileContent = await fs.readFile(filePath, 'utf8');
    if (!fileContent.trim()) {
      await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), 'utf8');
      return fallback;
    }

    return JSON.parse(fileContent) as T;
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

export async function getCommunityMemories(): Promise<CommunityMemory[]> {
  return readJsonFile<CommunityMemory[]>(communityFile, defaultCommunityMemories);
}

export async function addCommunityMemory(input: {
  name: string;
  city: string;
  memory: string;
}): Promise<CommunityMemory> {
  const currentMemories = await getCommunityMemories();
  const newMemory: CommunityMemory = {
    id: `memory-${Date.now()}`,
    name: input.name.trim(),
    city: input.city.trim(),
    memory: input.memory.trim(),
    createdAt: new Date().toISOString(),
  };

  const updatedMemories = [newMemory, ...currentMemories].slice(0, 30);
  await fs.writeFile(communityFile, JSON.stringify(updatedMemories, null, 2), 'utf8');

  return newMemory;
}

export async function getDistributorApplications(): Promise<DistributorApplication[]> {
  return readJsonFile<DistributorApplication[]>(distributorFile, []);
}

export async function addDistributorApplication(input: {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  businessType: string;
  region: string;
  goals: string;
}): Promise<DistributorApplication> {
  const currentApplications = await getDistributorApplications();
  const newApplication: DistributorApplication = {
    id: `application-${Date.now()}`,
    businessName: input.businessName.trim(),
    contactName: input.contactName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    businessType: input.businessType.trim(),
    region: input.region.trim(),
    goals: input.goals.trim(),
    createdAt: new Date().toISOString(),
  };

  const updatedApplications = [newApplication, ...currentApplications].slice(0, 100);
  await fs.writeFile(distributorFile, JSON.stringify(updatedApplications, null, 2), 'utf8');

  return newApplication;
}
