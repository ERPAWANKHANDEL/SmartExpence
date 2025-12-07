/**
 * SMS Parser Module
 * Parses bank SMS messages to extract transaction details
 */

import { Transaction, SMSMessage } from '../../types';

// Bank identifiers and their patterns
const BANK_PATTERNS = {
  AXISBANK: {
    senders: ['AXISBANK', 'AXIS'],
    patterns: [
      /Debit of Rs\.?\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
      /Credit of Rs\.?\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
      /Rs\.?\s*(\d+(?:,\d{3})*(?:\.\d{2})?)\s*(?:Debit|Credit)/i,
    ],
  },
  HDFCBANK: {
    senders: ['HDFCBANK', 'HDFC'],
    patterns: [
      /INR\s*(-?\d+(?:,\d{3})*(?:\.\d{2})?)/i,
      /Amount\s*INR\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    ],
  },
  ICICIBANK: {
    senders: ['ICICIBANK', 'ICICI'],
    patterns: [
      /Rs\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
      /Amt\s*Rs\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    ],
  },
  KOTAKBANK: {
    senders: ['KOTAKBANK', 'KOTAK'],
    patterns: [
      /Rs\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    ],
  },
  YESBANK: {
    senders: ['YESBANK', 'YESBAANK'],
    patterns: [
      /Rs\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    ],
  },
  SBIBANK: {
    senders: ['SBINFY', 'SBI'],
    patterns: [
      /Rs\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    ],
  },
};

interface ParsedSMS {
  amount: number;
  type: 'debit' | 'credit';
  bankName: string;
  description: string;
  timestamp: number;
}

/**
 * Extract amount from SMS body
 */
function extractAmount(body: string): number | null {
  const patterns = [
    /Rs\.?\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    /INR\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    /₹\s*(\d+(?:,\d{3})*(?:\.\d{2})?)/i,
    /(\d+(?:,\d{3})*(?:\.\d{2})?)\s*(?:debited|credited)/i,
  ];

  for (const pattern of patterns) {
    const match = body.match(pattern);
    if (match) {
      return parseFloat(match[1].replace(/,/g, ''));
    }
  }

  return null;
}

/**
 * Determine transaction type (debit or credit)
 */
function determineTransactionType(body: string): 'debit' | 'credit' {
  const debitPatterns = [
    /debit/i,
    /withdrawn/i,
    /spent/i,
    /charged/i,
    /transferred out/i,
    /-\s*Rs/i,
  ];

  const creditPatterns = [
    /credit/i,
    /deposited/i,
    /received/i,
    /transferred in/i,
    /refund/i,
    /\+\s*Rs/i,
  ];

  for (const pattern of debitPatterns) {
    if (pattern.test(body)) {
      return 'debit';
    }
  }

  for (const pattern of creditPatterns) {
    if (pattern.test(body)) {
      return 'credit';
    }
  }

  return 'debit'; // Default to debit
}

/**
 * Identify bank from sender
 */
function identifyBank(sender: string): string {
  const normalizedSender = sender.toUpperCase();

  for (const [bankName, config] of Object.entries(BANK_PATTERNS)) {
    if (config.senders.some((s) => normalizedSender.includes(s))) {
      return bankName;
    }
  }

  return 'UNKNOWN';
}

/**
 * Check if SMS is finance-related
 */
function isFinancialSMS(body: string, sender: string): boolean {
  const financialKeywords = [
    'debit',
    'credit',
    'transaction',
    'balance',
    'atm',
    'transfer',
    'payment',
    'withdrew',
    'account',
    'card',
    'spent',
    'deposited',
    'received',
    'charged',
    'refund',
  ];

  const bodyLower = body.toLowerCase();
  const hasFinancialKeyword = financialKeywords.some((keyword) =>
    bodyLower.includes(keyword),
  );

  const bankName = identifyBank(sender);
  const isFromBank = bankName !== 'UNKNOWN';

  return hasFinancialKeyword && isFromBank;
}

/**
 * Parse a single SMS message
 */
export function parseSMS(smsMessage: SMSMessage): ParsedSMS | null {
  const { body, sender, timestamp } = smsMessage;

  // Check if SMS is finance-related
  if (!isFinancialSMS(body, sender)) {
    return null;
  }

  const amount = extractAmount(body);
  if (!amount) {
    return null;
  }

  const type = determineTransactionType(body);
  const bankName = identifyBank(sender);

  return {
    amount,
    type,
    bankName,
    description: body,
    timestamp,
  };
}

/**
 * Convert parsed SMS to Transaction
 */
export function parsedSMSToTransaction(
  parsed: ParsedSMS,
  smsId: string,
): Transaction {
  return {
    id: `sms_${smsId}_${Date.now()}`,
    amount: parsed.amount,
    type: parsed.type,
    date: new Date(parsed.timestamp),
    bankName: parsed.bankName,
    description: parsed.description,
    category: inferCategory(parsed.description),
    smsId,
    isManual: false,
  };
}

/**
 * Infer expense category from transaction description
 */
function inferCategory(description: string): string {
  const categories = {
    food: [
      'restaurant',
      'food',
      'swiggy',
      'zomato',
      'cafe',
      'pizza',
      'burger',
      'delivery',
    ],
    transport: [
      'uber',
      'ola',
      'fuel',
      'petrol',
      'diesel',
      'parking',
      'taxi',
      'auto',
      'metro',
    ],
    entertainment: [
      'movie',
      'cinema',
      'ticket',
      'spotify',
      'netflix',
      'prime',
      'youtube',
      'game',
    ],
    shopping: [
      'amazon',
      'flipkart',
      'mall',
      'store',
      'shop',
      'clothing',
      'purchase',
    ],
    bills: [
      'electricity',
      'water',
      'internet',
      'mobile',
      'phone',
      'utility',
      'bill',
    ],
    healthcare: [
      'hospital',
      'doctor',
      'pharmacy',
      'medicine',
      'health',
      'clinic',
    ],
    education: [
      'school',
      'college',
      'university',
      'course',
      'tuition',
      'exam',
    ],
  };

  const descLower = description.toLowerCase();

  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some((keyword) => descLower.includes(keyword))) {
      return category;
    }
  }

  return 'other';
}

/**
 * Parse multiple SMS messages
 */
export function parseMultipleSMS(
  smsMessages: SMSMessage[],
): Transaction[] {
  return smsMessages
    .map((sms) => {
      const parsed = parseSMS(sms);
      if (parsed) {
        return parsedSMSToTransaction(parsed, sms.id);
      }
      return null;
    })
    .filter((transaction): transaction is Transaction => transaction !== null);
}
