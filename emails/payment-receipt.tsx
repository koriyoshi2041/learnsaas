import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
  Hr,
} from '@react-email/components'

interface PaymentReceiptEmailProps {
  organizationName: string
  planName: string
  amount: string
  date: string
}

export default function PaymentReceiptEmail({
  organizationName,
  planName,
  amount,
  date,
}: PaymentReceiptEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>Payment receipt for {organizationName}</Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Heading style={headingStyle}>Payment Receipt</Heading>
          <Text style={textStyle}>
            Thank you for your payment. Here are the details:
          </Text>
          <Hr style={hrStyle} />
          <Text style={detailStyle}>
            <strong>Organization:</strong> {organizationName}
          </Text>
          <Text style={detailStyle}>
            <strong>Plan:</strong> {planName}
          </Text>
          <Text style={detailStyle}>
            <strong>Amount:</strong> {amount}
          </Text>
          <Text style={detailStyle}>
            <strong>Date:</strong> {date}
          </Text>
          <Hr style={hrStyle} />
          <Text style={footerStyle}>
            If you have any questions about this charge, please contact support.
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

const bodyStyle = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
}

const containerStyle = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '40px 20px',
  maxWidth: '560px',
  borderRadius: '8px',
}

const headingStyle = {
  fontSize: '24px',
  fontWeight: 'bold' as const,
  textAlign: 'center' as const,
  margin: '0 0 24px',
}

const textStyle = {
  fontSize: '16px',
  lineHeight: '24px',
  color: '#333333',
}

const detailStyle = {
  fontSize: '14px',
  lineHeight: '24px',
  color: '#333333',
  margin: '4px 0',
}

const hrStyle = {
  borderColor: '#e6ebf1',
  margin: '20px 0',
}

const footerStyle = {
  fontSize: '14px',
  color: '#666666',
  marginTop: '32px',
}
