/**
 * Email Service using SendGrid
 * 
 * This service handles all email sending functionality for the INERTNESS platform.
 * It uses SendGrid's official Node.js SDK for reliable email delivery.
 * 
 * @module EmailService
 */

import sgMail from '@sendgrid/mail';

// Initialize SendGrid with API key from environment
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
} else {
  console.warn('⚠️  SENDGRID_API_KEY not set. Email functionality will be disabled.');
}

const FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL || 'noreply@inertness.com';
const FROM_NAME = process.env.SENDGRID_FROM_NAME || 'INERTNESS';
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

/**
 * Email Service Class
 * Provides methods for sending various types of emails
 */
export class EmailService {
  /**
   * Check if SendGrid is configured
   */
  private static isConfigured(): boolean {
    return !!process.env.SENDGRID_API_KEY;
  }

  /**
   * Send verification email to new users
   * @param to - Recipient email address
   * @param verificationLink - Link to verify email
   */
  static async sendVerificationEmail(to: string, verificationLink: string): Promise<void> {
    if (!this.isConfigured()) {
      console.log('📧 [MOCK] Verification email would be sent to:', to);
      console.log('🔗 Verification link:', verificationLink);
      return;
    }

    const msg = {
      to,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      subject: 'Verify Your Email - INERTNESS',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Email</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="font-size: 32px; font-weight: 700; margin: 0; color: #000;">INERTNESS</h1>
            </div>
            
            <div style="background: #f9f9f9; border-radius: 8px; padding: 40px; margin-bottom: 30px;">
              <h2 style="font-size: 24px; font-weight: 600; margin: 0 0 20px 0; color: #000;">Welcome to INERTNESS!</h2>
              <p style="font-size: 16px; line-height: 1.6; color: #333; margin: 0 0 30px 0;">
                Thank you for signing up. Please verify your email address by clicking the button below:
              </p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${verificationLink}" 
                   style="display: inline-block; padding: 16px 40px; background-color: #000; 
                          color: #fff; text-decoration: none; border-radius: 4px; font-size: 16px; font-weight: 600;">
                  Verify Email Address
                </a>
              </div>
              
              <p style="font-size: 14px; line-height: 1.6; color: #666; margin: 30px 0 0 0;">
                Or copy and paste this link into your browser:
              </p>
              <p style="font-size: 14px; color: #0066cc; word-break: break-all; margin: 10px 0 0 0;">
                ${verificationLink}
              </p>
            </div>
            
            <div style="text-align: center; padding: 20px 0; border-top: 1px solid #eee;">
              <p style="font-size: 12px; color: #999; margin: 0;">
                If you didn't create an account with INERTNESS, you can safely ignore this email.
              </p>
              <p style="font-size: 12px; color: #999; margin: 10px 0 0 0;">
                © ${new Date().getFullYear()} INERTNESS. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Verification email sent to ${to}`);
    } catch (error) {
      console.error('❌ Error sending verification email:', error);
      throw error;
    }
  }

  /**
   * Send password reset email
   * @param to - Recipient email address
   * @param resetLink - Link to reset password
   */
  static async sendPasswordResetEmail(to: string, resetLink: string): Promise<void> {
    if (!this.isConfigured()) {
      console.log('📧 [MOCK] Password reset email would be sent to:', to);
      console.log('🔗 Reset link:', resetLink);
      return;
    }

    const msg = {
      to,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      subject: 'Reset Your Password - INERTNESS',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Your Password</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="font-size: 32px; font-weight: 700; margin: 0; color: #000;">INERTNESS</h1>
            </div>
            
            <div style="background: #f9f9f9; border-radius: 8px; padding: 40px; margin-bottom: 30px;">
              <h2 style="font-size: 24px; font-weight: 600; margin: 0 0 20px 0; color: #000;">Password Reset Request</h2>
              <p style="font-size: 16px; line-height: 1.6; color: #333; margin: 0 0 30px 0;">
                We received a request to reset your password. Click the button below to create a new password:
              </p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${resetLink}" 
                   style="display: inline-block; padding: 16px 40px; background-color: #000; 
                          color: #fff; text-decoration: none; border-radius: 4px; font-size: 16px; font-weight: 600;">
                  Reset Password
                </a>
              </div>
              
              <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 30px 0;">
                <p style="font-size: 14px; color: #856404; margin: 0;">
                  ⚠️ This link will expire in <strong>1 hour</strong> for security reasons.
                </p>
              </div>
            </div>
            
            <div style="text-align: center; padding: 20px 0; border-top: 1px solid #eee;">
              <p style="font-size: 12px; color: #999; margin: 0;">
                If you didn't request a password reset, please ignore this email or contact our support team if you have concerns.
              </p>
              <p style="font-size: 12px; color: #999; margin: 10px 0 0 0;">
                © ${new Date().getFullYear()} INERTNESS. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Password reset email sent to ${to}`);
    } catch (error) {
      console.error('❌ Error sending password reset email:', error);
      throw error;
    }
  }

  /**
   * Send order confirmation email
   * @param to - Recipient email address
   * @param orderDetails - Order information
   */
  static async sendOrderConfirmation(to: string, orderDetails: {
    orderNumber: string;
    date: Date;
    items: Array<{ name: string; quantity: number; price: number }>;
    subtotal: number;
    shipping: number;
    tax: number;
    total: number;
    shippingAddress: {
      name: string;
      address: string;
      city: string;
      state: string;
      zip: string;
      country: string;
    };
  }): Promise<void> {
    if (!this.isConfigured()) {
      console.log('📧 [MOCK] Order confirmation would be sent to:', to);
      console.log('📦 Order:', orderDetails.orderNumber);
      return;
    }

    const msg = {
      to,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      subject: `Order Confirmation - ${orderDetails.orderNumber}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Confirmation</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="font-size: 32px; font-weight: 700; margin: 0; color: #000;">INERTNESS</h1>
            </div>
            
            <div style="background: #f9f9f9; border-radius: 8px; padding: 40px; margin-bottom: 30px;">
              <h2 style="font-size: 24px; font-weight: 600; margin: 0 0 10px 0; color: #000;">Thank You for Your Order!</h2>
              <p style="font-size: 14px; color: #666; margin: 0 0 30px 0;">
                Order Number: <strong>${orderDetails.orderNumber}</strong><br>
                Order Date: ${orderDetails.date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              
              <h3 style="font-size: 18px; font-weight: 600; margin: 0 0 20px 0; color: #000;">Order Summary</h3>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <thead>
                  <tr style="border-bottom: 2px solid #ddd;">
                    <th style="padding: 10px; text-align: left; font-size: 14px; color: #666;">Item</th>
                    <th style="padding: 10px; text-align: center; font-size: 14px; color: #666;">Qty</th>
                    <th style="padding: 10px; text-align: right; font-size: 14px; color: #666;">Price</th>
                  </tr>
                </thead>
                <tbody>
                  ${orderDetails.items.map(item => `
                    <tr style="border-bottom: 1px solid #eee;">
                      <td style="padding: 15px 10px; font-size: 14px; color: #333;">${item.name}</td>
                      <td style="padding: 15px 10px; text-align: center; font-size: 14px; color: #333;">${item.quantity}</td>
                      <td style="padding: 15px 10px; text-align: right; font-size: 14px; color: #333;">$${item.price.toFixed(2)}</td>
                    </tr>
                  `).join('')}
                </tbody>
                <tfoot>
                  <tr>
                    <td colspan="2" style="padding: 10px; text-align: right; font-size: 14px; color: #666;">Subtotal:</td>
                    <td style="padding: 10px; text-align: right; font-size: 14px; color: #333;">$${orderDetails.subtotal.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colspan="2" style="padding: 10px; text-align: right; font-size: 14px; color: #666;">Shipping:</td>
                    <td style="padding: 10px; text-align: right; font-size: 14px; color: #333;">$${orderDetails.shipping.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colspan="2" style="padding: 10px; text-align: right; font-size: 14px; color: #666;">Tax:</td>
                    <td style="padding: 10px; text-align: right; font-size: 14px; color: #333;">$${orderDetails.tax.toFixed(2)}</td>
                  </tr>
                  <tr style="border-top: 2px solid #ddd;">
                    <td colspan="2" style="padding: 15px 10px; text-align: right; font-size: 16px; font-weight: 600; color: #000;">Total:</td>
                    <td style="padding: 15px 10px; text-align: right; font-size: 16px; font-weight: 600; color: #000;">$${orderDetails.total.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>
              
              <h3 style="font-size: 18px; font-weight: 600; margin: 30px 0 15px 0; color: #000;">Shipping Address</h3>
              <div style="background: #fff; padding: 20px; border-radius: 4px; font-size: 14px; line-height: 1.6; color: #333;">
                ${orderDetails.shippingAddress.name}<br>
                ${orderDetails.shippingAddress.address}<br>
                ${orderDetails.shippingAddress.city}, ${orderDetails.shippingAddress.state} ${orderDetails.shippingAddress.zip}<br>
                ${orderDetails.shippingAddress.country}
              </div>
              
              <p style="font-size: 14px; line-height: 1.6; color: #666; margin: 30px 0 0 0;">
                We'll send you a shipping confirmation email with tracking information once your order ships.
              </p>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${BASE_URL}/orders/${orderDetails.orderNumber}" 
                 style="display: inline-block; padding: 12px 30px; background-color: #000; 
                        color: #fff; text-decoration: none; border-radius: 4px; font-size: 14px; font-weight: 600;">
                View Order Details
              </a>
            </div>
            
            <div style="text-align: center; padding: 20px 0; border-top: 1px solid #eee;">
              <p style="font-size: 12px; color: #999; margin: 0;">
                Questions? Contact us at support@inertness.com
              </p>
              <p style="font-size: 12px; color: #999; margin: 10px 0 0 0;">
                © ${new Date().getFullYear()} INERTNESS. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Order confirmation sent to ${to}`);
    } catch (error) {
      console.error('❌ Error sending order confirmation:', error);
      throw error;
    }
  }

  /**
   * Send welcome email to new users
   * @param to - Recipient email address
   * @param userName - User's name
   */
  static async sendWelcomeEmail(to: string, userName: string): Promise<void> {
    if (!this.isConfigured()) {
      console.log('📧 [MOCK] Welcome email would be sent to:', to);
      return;
    }

    const msg = {
      to,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      subject: 'Welcome to INERTNESS!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to INERTNESS</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="font-size: 32px; font-weight: 700; margin: 0; color: #000;">INERTNESS</h1>
            </div>
            
            <div style="background: #f9f9f9; border-radius: 8px; padding: 40px; margin-bottom: 30px;">
              <h2 style="font-size: 24px; font-weight: 600; margin: 0 0 20px 0; color: #000;">Welcome, ${userName}!</h2>
              <p style="font-size: 16px; line-height: 1.6; color: #333; margin: 0 0 30px 0;">
                Thank you for joining INERTNESS. We're excited to have you as part of our community.
              </p>
              
              <h3 style="font-size: 18px; font-weight: 600; margin: 0 0 15px 0; color: #000;">Get Started</h3>
              <ul style="font-size: 14px; line-height: 1.8; color: #666; margin: 0 0 30px 0; padding-left: 20px;">
                <li>Browse our latest collections</li>
                <li>Complete your profile</li>
                <li>Subscribe to our newsletter for exclusive offers</li>
                <li>Follow us on social media</li>
              </ul>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${BASE_URL}/shop" 
                   style="display: inline-block; padding: 16px 40px; background-color: #000; 
                          color: #fff; text-decoration: none; border-radius: 4px; font-size: 16px; font-weight: 600;">
                  Start Shopping
                </a>
              </div>
            </div>
            
            <div style="text-align: center; padding: 20px 0; border-top: 1px solid #eee;">
              <p style="font-size: 12px; color: #999; margin: 0;">
                Need help? Contact us at support@inertness.com
              </p>
              <p style="font-size: 12px; color: #999; margin: 10px 0 0 0;">
                © ${new Date().getFullYear()} INERTNESS. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Welcome email sent to ${to}`);
    } catch (error) {
      console.error('❌ Error sending welcome email:', error);
      throw error;
    }
  }

  /**
   * Send shipping confirmation email
   * @param to - Recipient email address
   * @param orderNumber - Order number
   * @param trackingNumber - Shipping tracking number
   * @param carrier - Shipping carrier name
   */
  static async sendShippingConfirmation(
    to: string,
    orderNumber: string,
    trackingNumber: string,
    carrier: string
  ): Promise<void> {
    if (!this.isConfigured()) {
      console.log('📧 [MOCK] Shipping confirmation would be sent to:', to);
      console.log('📦 Tracking:', trackingNumber);
      return;
    }

    const msg = {
      to,
      from: { email: FROM_EMAIL, name: FROM_NAME },
      subject: `Your Order Has Shipped - ${orderNumber}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Shipping Confirmation</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;">
          <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="font-size: 32px; font-weight: 700; margin: 0; color: #000;">INERTNESS</h1>
            </div>
            
            <div style="background: #f9f9f9; border-radius: 8px; padding: 40px; margin-bottom: 30px;">
              <h2 style="font-size: 24px; font-weight: 600; margin: 0 0 20px 0; color: #000;">📦 Your Order Has Shipped!</h2>
              <p style="font-size: 16px; line-height: 1.6; color: #333; margin: 0 0 30px 0;">
                Great news! Your order <strong>${orderNumber}</strong> is on its way.
              </p>
              
              <div style="background: #fff; padding: 20px; border-radius: 4px; margin-bottom: 30px;">
                <p style="font-size: 14px; color: #666; margin: 0 0 10px 0;">Carrier:</p>
                <p style="font-size: 16px; font-weight: 600; color: #000; margin: 0 0 20px 0;">${carrier}</p>
                
                <p style="font-size: 14px; color: #666; margin: 0 0 10px 0;">Tracking Number:</p>
                <p style="font-size: 16px; font-weight: 600; color: #000; margin: 0;">${trackingNumber}</p>
              </div>
              
              <div style="text-align: center;">
                <a href="${BASE_URL}/track/${trackingNumber}" 
                   style="display: inline-block; padding: 16px 40px; background-color: #000; 
                          color: #fff; text-decoration: none; border-radius: 4px; font-size: 16px; font-weight: 600;">
                  Track Your Package
                </a>
              </div>
            </div>
            
            <div style="text-align: center; padding: 20px 0; border-top: 1px solid #eee;">
              <p style="font-size: 12px; color: #999; margin: 0;">
                Questions? Contact us at support@inertness.com
              </p>
              <p style="font-size: 12px; color: #999; margin: 10px 0 0 0;">
                © ${new Date().getFullYear()} INERTNESS. All rights reserved.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await sgMail.send(msg);
      console.log(`✅ Shipping confirmation sent to ${to}`);
    } catch (error) {
      console.error('❌ Error sending shipping confirmation:', error);
      throw error;
    }
  }
}

export default EmailService;
