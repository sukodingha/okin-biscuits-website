import { promises as fs } from 'fs';
import path from 'path';

import { getAdminDb } from '@/lib/firebase';

export type CommunityMemory = {
  id: string;
  name: string;
  city: string;
  memory: string;
  createdAt: string;
  status?: 'approved';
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
  status?: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt?: string;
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
    status: 'approved',
  },
  {
    id: 'memory-2',
    name: 'Tunde',
    city: 'Lagos',
    memory: 'My mum always kept a pack in the kitchen. Okin meant comfort and celebration.',
    createdAt: '2024-01-18T12:30:00.000Z',
    status: 'approved',
  },
  {
    id: 'memory-3',
    name: 'Nneka',
    city: 'Ibadan',
    memory: 'Still the same golden taste I remember from childhood—only better, because it’s back.',
    createdAt: '2024-01-22T07:45:00.000Z',
    status: 'approved',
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

async function getDbCollection<T>(collectionName: string) {
  const db = getAdminDb();

  if (!db) {
    return null;
  }

  const snapshot = await db.collection(collectionName).orderBy('createdAt', 'desc').get();
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...(doc.data() as T),
    createdAt: doc.data().createdAt?.toDate?.()?.toISOString?.() || doc.data().createdAt || new Date().toISOString(),
  })) as T[];
}

export async function getCommunityMemories(): Promise<CommunityMemory[]> {
  const firestoreData = await getDbCollection<CommunityMemory>('communityMemories');
  if (firestoreData) {
    return firestoreData.filter((item) => item.name && item.memory);
  }

  return readJsonFile<CommunityMemory[]>(communityFile, defaultCommunityMemories);
}

export async function addCommunityMemory(input: {
  name: string;
  city: string;
  memory: string;
}): Promise<CommunityMemory> {
  const db = getAdminDb();
  const newMemory: CommunityMemory = {
    id: `memory-${Date.now()}`,
    name: input.name.trim(),
    city: input.city.trim(),
    memory: input.memory.trim(),
    createdAt: new Date().toISOString(),
    status: 'approved',
  };

  if (db) {
    await db.collection('communityMemories').doc(newMemory.id).set({
      ...newMemory,
      createdAt: new Date(newMemory.createdAt),
    });
    return newMemory;
  }

  const currentMemories = await getCommunityMemories();
  const updatedMemories = [newMemory, ...currentMemories].slice(0, 30);
  await fs.writeFile(communityFile, JSON.stringify(updatedMemories, null, 2), 'utf8');

  return newMemory;
}

export async function getDistributorApplications(): Promise<DistributorApplication[]> {
  const firestoreData = await getDbCollection<DistributorApplication>('distributorApplications');
  if (firestoreData) {
    return firestoreData.filter((item) => item.businessName && item.email);
  }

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
  const db = getAdminDb();
  const newApplication: DistributorApplication = {
    id: `application-${Date.now()}`,
    businessName: input.businessName.trim(),
    contactName: input.contactName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    businessType: input.businessType.trim(),
    region: input.region.trim(),
    goals: input.goals.trim(),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  if (db) {
    await db.collection('distributorApplications').doc(newApplication.id).set({
      ...newApplication,
      createdAt: new Date(newApplication.createdAt),
    });
    return newApplication;
  }

  const currentApplications = await getDistributorApplications();
  const updatedApplications = [newApplication, ...currentApplications].slice(0, 100);
  await fs.writeFile(distributorFile, JSON.stringify(updatedApplications, null, 2), 'utf8');

  return newApplication;
}

export async function updateDistributorApplicationStatus(applicationId: string, status: 'approved' | 'rejected' | 'pending') {
  const db = getAdminDb();

  if (db) {
    await db.collection('distributorApplications').doc(applicationId).update({
      status,
      updatedAt: new Date(),
    });
    return;
  }

  const applications = await readJsonFile<DistributorApplication[]>(distributorFile, []);
  const nextApplications = applications.map((application) =>
    application.id === applicationId
      ? { ...application, status, updatedAt: new Date().toISOString() }
      : application,
  );

  await fs.writeFile(distributorFile, JSON.stringify(nextApplications, null, 2), 'utf8');
}
