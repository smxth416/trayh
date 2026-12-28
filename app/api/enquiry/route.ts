import { NextRequest, NextResponse } from 'next/server';
import { COMPANY } from '@/lib/site';
import { validateEnquiry } from '@/lib/validation';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Invalid enquiry payload. Please check your details and try again.',
        fieldErrors: {},
      },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Invalid enquiry payload. Please check your details and try again.',
        fieldErrors: {},
      },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  const result = validateEnquiry({
    name: typeof record.name === 'string' ? record.name : '',
    email: typeof record.email === 'string' ? record.email : '',
    phone: typeof record.phone === 'string' ? record.phone : '',
    company: typeof record.company === 'string' ? record.company : '',
    service: typeof record.service === 'string' ? record.service : '',
    message: typeof record.message === 'string' ? record.message : '',
    consent: record.consent === true || record.consent === 'on' || record.consent === 'true',
    website: typeof record.website === 'string' ? record.website : '',
  });

  if (result.spam) {
    return NextResponse.json({
      status: 'success',
      message: 'Thank you. Your message has been received.',
      fieldErrors: {},
      deliveryMode: 'recorded',
    });
  }

  if (!result.valid) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Please check the highlighted fields and try again.',
        fieldErrors: result.errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.ENQUIRY_TO_EMAIL?.trim() || COMPANY.email;

  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Trayh Website <no-reply@trayh.com>',
          to: [recipient],
          reply_to: result.sanitized.email,
          subject: `New Trayh enquiry from ${result.sanitized.name}${result.sanitized.service ? ` (${result.sanitized.service})` : ''}`,
          text: [
            `Name: ${result.sanitized.name}`,
            `Email: ${result.sanitized.email}`,
            result.sanitized.phone ? `Phone: ${result.sanitized.phone}` : null,
            result.sanitized.company ? `Company: ${result.sanitized.company}` : null,
            result.sanitized.service ? `Service: ${result.sanitized.service}` : null,
            '',
            'Message:',
            result.sanitized.message,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
      });

      if (!response.ok) {
        return NextResponse.json(
          {
            status: 'error',
            message: `We could not send your enquiry automatically right now. Please email ${COMPANY.email} or call ${COMPANY.phoneDisplay}.`,
            fieldErrors: {},
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        status: 'success',
        message: `Thank you, ${result.sanitized.name}. Our team in Rajkot has received your enquiry and will reply to ${result.sanitized.email} within one business day.`,
        fieldErrors: {},
        deliveryMode: 'emailed',
        submittedEmail: result.sanitized.email,
      });
    } catch {
      return NextResponse.json(
        {
          status: 'error',
          message: `We could not reach our email service right now. Please email ${COMPANY.email} directly.`,
          fieldErrors: {},
        },
        { status: 502 }
      );
    }
  }

  console.info('[Trayh enquiry recorded - configure RESEND_API_KEY to deliver email]', {
    to: recipient,
    name: result.sanitized.name,
    email: result.sanitized.email,
    service: result.sanitized.service,
  });

  return NextResponse.json({
    status: 'success',
    message: `Thank you, ${result.sanitized.name}. Your enquiry has been validated and recorded. Because email delivery is not connected in this preview environment, please also send urgent notes to ${COMPANY.email}.`,
    fieldErrors: {},
    deliveryMode: 'recorded',
    submittedEmail: result.sanitized.email,
  });
}
