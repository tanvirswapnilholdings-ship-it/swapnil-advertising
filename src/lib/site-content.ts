// site-content.ts — Utility to load site content from content collection
import { getEntry } from 'astro:content';

let cachedSiteContent: any = null;

export async function getSiteContent() {
  if (cachedSiteContent) return cachedSiteContent;
  const entry = await getEntry('site', 'config');
  cachedSiteContent = entry?.data || {};
  return cachedSiteContent;
}

// Helper to get a specific section
export async function getServices() {
  const content = await getSiteContent();
  return content.services || [];
}

export async function getPackages() {
  const content = await getSiteContent();
  return content.packages || {};
}

export async function getProcess() {
  const content = await getSiteContent();
  return content.process || [];
}

export async function getTrustPoints() {
  const content = await getSiteContent();
  return content.trustPoints || [];
}

export async function getStats() {
  const content = await getSiteContent();
  return content.stats || [];
}

export async function getFAQs() {
  const content = await getSiteContent();
  return content.faqs || [];
}

export async function getWhyUs() {
  const content = await getSiteContent();
  return content.whyUs?.items || [];
}

export async function getBrand() {
  const content = await getSiteContent();
  return content.brand || {};
}

export async function getContact() {
  const content = await getSiteContent();
  return content.contact || {};
}