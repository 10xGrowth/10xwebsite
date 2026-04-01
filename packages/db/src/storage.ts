import { db } from "./db";
import {
  subscribers,
  inquiries,
  type InsertSubscriber,
  type InsertInquiry,
  type Subscriber,
  type Inquiry
} from "./schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Newsletter
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
  getSubscriberByEmail(email: string): Promise<Subscriber | undefined>;

  // Contact
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
}

export class MemStorage implements IStorage {
  private subscribers: Map<number, Subscriber>;
  private inquiries: Map<number, Inquiry>;
  private currentId: number;

  constructor() {
    this.subscribers = new Map();
    this.inquiries = new Map();
    this.currentId = 1;
  }

  async createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber> {
    const id = this.currentId++;
    const newSubscriber: Subscriber = {
      ...subscriber,
      id,
      createdAt: new Date(),
    };
    this.subscribers.set(id, newSubscriber);
    return newSubscriber;
  }

  async getSubscriberByEmail(email: string): Promise<Subscriber | undefined> {
    return Array.from(this.subscribers.values()).find(
      (s) => s.email === email,
    );
  }

  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const id = this.currentId++;
    const newInquiry: Inquiry = {
      ...inquiry,
      id,
      createdAt: new Date(),
      phone: inquiry.phone ?? null,
      subject: inquiry.subject ?? null,
      message: inquiry.message ?? null,
    };
    this.inquiries.set(id, newInquiry);
    return newInquiry;
  }
}

export class DatabaseStorage implements IStorage {
  async createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber> {
    const [newSubscriber] = await db.insert(subscribers).values(subscriber).returning();
    return newSubscriber;
  }

  async getSubscriberByEmail(email: string): Promise<Subscriber | undefined> {
    const [subscriber] = await db.select().from(subscribers).where(eq(subscribers.email, email));
    return subscriber;
  }

  async createInquiry(inquiry: InsertInquiry): Promise<Inquiry> {
    const [newInquiry] = await db.insert(inquiries).values(inquiry).returning();
    return newInquiry;
  }
}

export const storage = process.env.DATABASE_URL
  ? new DatabaseStorage()
  : new MemStorage();
