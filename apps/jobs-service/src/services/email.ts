import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_mock_key');

export const sendStatusChangeEmail = async (candidateEmail: string, candidateName: string, jobTitle: string, newStatus: string) => {
  try {
    const { data, error } = await resend.emails.send({
      from: 'RecrutAI <notifications@recrutai.io>',
      to: [candidateEmail],
      subject: `Mise à jour de votre candidature - ${jobTitle}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px;">
          <h2>Bonjour ${candidateName},</h2>
          <p>Le statut de votre candidature pour le poste de <strong>${jobTitle}</strong> a été mis à jour.</p>
          <p>Nouveau statut : <strong style="color: #2563EB;">${newStatus}</strong></p>
          <br/>
          <p>Connectez-vous à votre espace candidat pour plus de détails.</p>
          <p>L'équipe RecrutAI</p>
        </div>
      `,
    });

    if (error) {
      console.error('Error sending email:', error);
      return false;
    }

    console.log('Email sent successfully:', data);
    return true;
  } catch (error) {
    console.error('Resend service error:', error);
    return false;
  }
};
