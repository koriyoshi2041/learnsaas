import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Button,
} from '@react-email/components'

interface InvitationEmailProps {
  inviterName: string
  organizationName: string
  inviteUrl: string
  role: string
}

export default function InvitationEmail({
  inviterName,
  organizationName,
  inviteUrl,
  role,
}: InvitationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>
        {inviterName} invited you to join {organizationName}
      </Preview>
      <Body style={bodyStyle}>
        <Container style={containerStyle}>
          <Heading style={headingStyle}>You have been invited!</Heading>
          <Text style={textStyle}>
            {inviterName} has invited you to join{' '}
            <strong>{organizationName}</strong> as a <strong>{role}</strong>.
          </Text>
          <Section style={buttonContainerStyle}>
            <Button style={buttonStyle} href={inviteUrl}>
              Accept Invitation
            </Button>
          </Section>
          <Text style={footerStyle}>
            This invitation expires in 7 days. If you did not expect this
            invitation, you can ignore this email.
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

const buttonContainerStyle = {
  textAlign: 'center' as const,
  margin: '32px 0',
}

const buttonStyle = {
  backgroundColor: '#000000',
  color: '#ffffff',
  padding: '12px 24px',
  borderRadius: '6px',
  textDecoration: 'none',
  fontSize: '14px',
  fontWeight: 'bold' as const,
}

const footerStyle = {
  fontSize: '14px',
  color: '#666666',
  marginTop: '32px',
}
