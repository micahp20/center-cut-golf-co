export type InquiryDetails = {
  name: string;
  email: string;
  phone: string;
  event_type: string;
  event_date: string;
  city: string;
  guest_count: number;
  duration_hours: number | null;
  notes: string;
};

export type InquiryMessage = {
  subject: string;
  html: string;
  text: string;
};

const CREST_URL = "https://centercutgolfco.com/center-cut/emblem.png";
const SITE_URL = "https://centercutgolfco.com";
const SITE_LABEL = "centercutgolfco.com";
const ADMIN_URL = "https://centercutgolfco.com/admin";
const PHONE_DISPLAY = "(720) 928-1208";
const PHONE_TEL = "tel:+17209281208";
const HEADER = "#00361e";
const CREAM = "#faf8ef";
const GOLD = "#ffca20";
const INK = "#062e21";
const CARD = "#ffffff";
const NEXT_STEP = "We'll respond within 24 hours with a custom quote. Nothing is booked until you confirm.";
const MOTTO = "Community • Quality • Good Times.";
const HEADING_FONT = "Georgia,'Times New Roman',serif";
const BODY_FONT = "Arial,Helvetica,sans-serif";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function htmlText(value: string): string {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, "<br>");
}

function oneLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim();
}

export function firstName(name: string): string {
  const token = name.trim().split(/\s+/)[0];
  return token || name.trim();
}

export function formatEventDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return isoDate;
  const weekday = WEEKDAYS[new Date(Date.UTC(year, monthIndex, day)).getUTCDay()];
  return `${weekday}, ${MONTHS[monthIndex]} ${day}, ${year}`;
}

export function formatHours(hours: number): string {
  const rounded = Math.round((hours + Number.EPSILON) * 100) / 100;
  const shown = String(rounded);
  return `${shown} ${shown === "1" ? "hour" : "hours"}`;
}

function telHref(phone: string): string | null {
  const hasPlus = phone.trim().startsWith("+");
  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;
  if (hasPlus) return `tel:+${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`;
  return `tel:${digits}`;
}

type DetailRow = { label: string; value: string };

function eventRows(inquiry: InquiryDetails, dateLabel: string): DetailRow[] {
  const rows: DetailRow[] = [
    { label: "Event type", value: inquiry.event_type },
    { label: "Date", value: dateLabel },
    { label: "City", value: inquiry.city },
    { label: "Guests", value: String(inquiry.guest_count) },
  ];
  if (inquiry.duration_hours !== null && Number.isFinite(inquiry.duration_hours)) {
    rows.push({ label: "Hours", value: formatHours(inquiry.duration_hours) });
  }
  rows.push({ label: "Notes", value: inquiry.notes.trim() ? inquiry.notes : "—" });
  return rows;
}

function detailText(rows: DetailRow[]): string {
  return rows.map((row) => `${row.label}: ${row.value}`).join("\n");
}

function block(content: string, tdStyle: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="${tdStyle}">${content}</td></tr></table>`;
}

function detailCard(title: string, rows: DetailRow[]): string {
  const fields = rows.map((row, index) => {
    const bottom = index === rows.length - 1 ? "18px" : "14px";
    return `<tr><td style="padding:0 22px 2px;font-family:${BODY_FONT};font-size:11px;line-height:1.3;letter-spacing:0.14em;text-transform:uppercase;font-weight:bold;color:${INK};">${escapeHtml(row.label)}</td></tr>
    <tr><td style="padding:0 22px ${bottom};font-family:${BODY_FONT};font-size:16px;line-height:1.5;color:${INK};word-wrap:break-word;overflow-wrap:break-word;">${htmlText(row.value)}</td></tr>`;
  }).join("");

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
    <tr>
      <td style="padding:0 0 12px;font-family:${HEADING_FONT};font-size:22px;line-height:1.3;color:${INK};">${escapeHtml(title)}</td>
    </tr>
    <tr>
      <td>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${CARD}" style="border-collapse:collapse;background:${CARD};border:1px solid ${INK};">
          <tr>
            <td bgcolor="${GOLD}" height="4" style="background:${GOLD};height:4px;font-size:0;line-height:0;mso-line-height-rule:exactly;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding-top:16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">${fields}</table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>`;
}

function emailDocument(preheader: string, body: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light only">
  <meta name="supported-color-schemes" content="light">
  <title>Center Cut Golf Co</title>
  <style>
    @media only screen and (max-width:600px) {
      .email-pad { padding-left:16px !important; padding-right:16px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background:${CREAM};color:${INK};-webkit-text-size-adjust:100%;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${CREAM};">${preheader}${"&nbsp;&zwnj;".repeat(24)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${CREAM}" style="border-collapse:collapse;background:${CREAM};margin:0;padding:0;">
    <tr>
      <td align="center">
        <!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr>
            <td class="email-pad" align="center" bgcolor="${HEADER}" style="background:${HEADER};padding:28px 24px 24px;">
              <img src="${CREST_URL}" width="112" height="112" alt="Center Cut Golf Co" style="display:block;width:112px;height:112px;margin:0 auto;border:0;outline:none;text-decoration:none;">
            </td>
          </tr>
          <tr>
            <td class="email-pad" bgcolor="${CREAM}" style="background:${CREAM};padding:32px 24px 28px;">
              ${body}
            </td>
          </tr>
          <tr>
            <td class="email-pad" align="center" bgcolor="${HEADER}" style="background:${HEADER};padding:28px 24px 32px;">
              <p style="margin:0;font-family:${HEADING_FONT};font-size:20px;line-height:1.3;color:${CREAM};">Center Cut Golf Co</p>
              <p style="margin:8px 0 0;font-family:${BODY_FONT};font-size:13px;line-height:1.5;letter-spacing:0.04em;color:${GOLD};">${MOTTO}</p>
              <p style="margin:12px 0 0;font-family:${BODY_FONT};font-size:14px;line-height:1.5;"><a href="${SITE_URL}" target="_blank" style="color:${CREAM};text-decoration:underline;">${SITE_LABEL}</a></p>
            </td>
          </tr>
        </table>
        <!--[if mso]></td></tr></table><![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function textLink(href: string, label: string, style: string): string {
  return `<a href="${escapeHtml(href)}" style="${style}">${escapeHtml(label)}</a>`;
}

export function customerMessage(inquiry: InquiryDetails): InquiryMessage {
  const name = oneLine(firstName(inquiry.name));
  const dateLabel = formatEventDate(inquiry.event_date);
  const rows = eventRows(inquiry, dateLabel);
  const subject = `We got your request, ${name}! ⛳`;
  const nameHtml = escapeHtml(name);
  const linkStyle = `font-family:${BODY_FONT};color:${INK};font-weight:bold;text-decoration:underline;`;
  const body = [
    block(`We got your request, ${nameHtml}!`, `padding:0 0 16px;font-family:${HEADING_FONT};font-size:28px;line-height:1.25;color:${INK};`),
    block(`Thank you, ${nameHtml}. We're glad you reached out to Center Cut Golf Co. Here's a copy of what you sent us.`, `padding:0 0 24px;font-family:${BODY_FONT};font-size:16px;line-height:1.6;color:${INK};`),
    detailCard("Your event", rows),
    block("What happens next:", `padding:20px 0 8px;font-family:${HEADING_FONT};font-size:22px;line-height:1.3;color:${INK};`),
    block(escapeHtml(NEXT_STEP), `padding:0 0 16px;font-family:${BODY_FONT};font-size:16px;line-height:1.6;color:${INK};`),
    block(`Call ${textLink(PHONE_TEL, PHONE_DISPLAY, linkStyle)} or reply to this email.`, `padding:0;font-family:${BODY_FONT};font-size:16px;line-height:1.6;color:${INK};`),
  ].join("");

  const text = [
    subject,
    "",
    `Thank you, ${name}. We're glad you reached out to Center Cut Golf Co. Here's a copy of what you sent us.`,
    "",
    "Your event",
    detailText(rows),
    "",
    `What happens next: ${NEXT_STEP}`,
    "",
    `Call ${PHONE_DISPLAY} or reply to this email.`,
    "",
    "Center Cut Golf Co",
    MOTTO,
    SITE_LABEL,
  ].join("\n");

  return {
    subject,
    html: emailDocument(escapeHtml(`Thanks, ${name}. ${NEXT_STEP}`), body),
    text,
  };
}

export function teamMessage(inquiry: InquiryDetails): InquiryMessage {
  const dateLabel = formatEventDate(inquiry.event_date);
  const rows = eventRows(inquiry, dateLabel);
  const eventType = oneLine(inquiry.event_type);
  const city = oneLine(inquiry.city);
  const subject = `New quote request: ${eventType} · ${dateLabel} · ${city}`;
  const phoneHref = telHref(inquiry.phone);
  const linkStyle = `font-family:${BODY_FONT};color:${INK};font-weight:bold;text-decoration:underline;word-wrap:break-word;overflow-wrap:break-word;display:inline-block;`;
  const labelStyle = `font-family:${BODY_FONT};font-size:11px;line-height:1.3;letter-spacing:0.14em;text-transform:uppercase;font-weight:bold;color:${INK};`;
  const phoneLabel = oneLine(inquiry.phone);
  const phoneLink = phoneHref
    ? textLink(phoneHref, phoneLabel, `${linkStyle}padding:6px 0;font-size:18px;line-height:1.4;`)
    : `<span style="${linkStyle}padding:6px 0;font-size:18px;line-height:1.4;">${escapeHtml(phoneLabel)}</span>`;
  const emailLink = textLink(`mailto:${inquiry.email}`, inquiry.email, `${linkStyle}padding:6px 0;font-size:16px;line-height:1.4;`);
  const body = [
    block("New quote request", `padding:0 0 8px;font-family:${BODY_FONT};font-size:12px;line-height:1.4;letter-spacing:0.14em;text-transform:uppercase;font-weight:bold;color:${INK};`),
    block(htmlText(oneLine(inquiry.name)), `padding:0;font-family:${HEADING_FONT};font-size:28px;line-height:1.25;color:${INK};`),
    block(`${escapeHtml(eventType)} · ${escapeHtml(dateLabel)} · ${htmlText(city)}`, `padding:8px 0 0;font-family:${BODY_FONT};font-size:15px;line-height:1.5;color:${INK};`),
    block("Phone", `padding:18px 0 0;${labelStyle}`),
    block(phoneLink, `padding:0;font-family:${BODY_FONT};font-size:18px;line-height:1.4;`),
    block("Email", `padding:10px 0 0;${labelStyle}`),
    block(emailLink, `padding:0 0 22px;font-family:${BODY_FONT};font-size:16px;line-height:1.4;`),
    detailCard("Event details", rows),
    block("Sign in to review the request and update its status.", `padding:20px 0 16px;font-family:${BODY_FONT};font-size:16px;line-height:1.6;color:${INK};`),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td align="center" style="padding:4px 0 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:collapse;"><tr><td align="center" bgcolor="${GOLD}" style="background:${GOLD};padding:14px 32px;"><a href="${ADMIN_URL}" target="_blank" style="font-family:${BODY_FONT};font-size:16px;font-weight:bold;line-height:20px;color:${INK};text-decoration:none;">Open admin</a></td></tr></table></td></tr></table>`,
  ].join("");

  const text = [
    subject,
    "",
    `Name: ${oneLine(inquiry.name)}`,
    `Phone: ${oneLine(inquiry.phone)}`,
    `Email: ${oneLine(inquiry.email)}`,
    "",
    detailText(rows),
    "",
    "Sign in to review the request and update its status.",
    ADMIN_URL,
    "",
    "Reply to this email to reach the customer.",
    "",
    "Center Cut Golf Co",
    MOTTO,
    SITE_LABEL,
  ].join("\n");

  return {
    subject,
    html: emailDocument(escapeHtml(`${oneLine(inquiry.name)} · ${oneLine(inquiry.phone)} · ${eventType}`), body),
    text,
  };
}
