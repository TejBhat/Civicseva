import Colors from '../constants/colors';
import { IssueStatus } from '../types/issue';

// ── formatDate ────────────────────────────────────────────────────────────────
// Converts ISO date string → "2 hours ago", "Yesterday", "18 Apr"
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1)   return 'Just now';
  if (diffMins < 60)  return `${diffMins} minute${diffMins === 1 ? '' : 's'} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7)   return `${diffDays} days ago`;

  // Older than a week — show actual date
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ── getStatusColor ────────────────────────────────────────────────────────────
// Maps IssueStatus → { bg, text, dot } color set
export interface StatusColors {
  bg: string;
  text: string;
  dot: string;
}

export function getStatusColor(status: IssueStatus): StatusColors {
  switch (status) {
    case 'Pending':
      return { bg: Colors.orangeLight, text: Colors.orange,  dot: Colors.orange  };
    case 'Assigned':
      return { bg: '#FFF8E6',          text: '#D4860A',      dot: '#D4860A'      };
    case 'In Progress':
      return { bg: '#FFF8E6',          text: '#D4860A',      dot: '#D4860A'      };
    case 'Resolved':
      return { bg: Colors.greenLight,  text: Colors.green,   dot: Colors.green   };
    case 'Rejected':
      return { bg: '#FFF0F0',          text: '#E85555',      dot: '#E85555'      };
    default:
      return { bg: Colors.gray50,      text: Colors.gray500, dot: Colors.gray500 };
  }
}

// ── validateForm ──────────────────────────────────────────────────────────────

// Validates Indian mobile number
export function validatePhone(phone: string): string | null {
  const cleaned = phone.replace(/\s/g, '');
  if (!cleaned)              return 'Mobile number is required';
  if (!/^\d+$/.test(cleaned)) return 'Only digits are allowed';
  if (cleaned.length !== 10) return 'Enter a valid 10-digit mobile number';
  return null; // valid
}

// Validates OTP input
export function validateOtp(otp: string): string | null {
  if (!otp)            return 'OTP is required';
  if (otp.length !== 6) return 'OTP must be 6 digits';
  if (!/^\d+$/.test(otp)) return 'OTP must contain only digits';
  return null;
}

// Validates report form before submission
export interface ReportFormErrors {
  type?: string;
  description?: string;
  location?: string;
}

export function validateReportForm(fields: {
  type: string;
  description: string;
  hasLocation: boolean;
}): ReportFormErrors {
  const errors: ReportFormErrors = {};
  if (!fields.type)                         errors.type = 'Please select an issue type';
  if (!fields.description.trim())           errors.description = 'Please add a description';
  if (fields.description.trim().length < 10) errors.description = 'Description must be at least 10 characters';
  if (!fields.hasLocation)                  errors.location = 'Location is required to submit a report';
  return errors;
}