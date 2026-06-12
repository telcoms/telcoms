import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, phone, address, time } = await request.json();

    // 1. 유효성 검사
    if (!name || !phone) {
      return NextResponse.json(
        { message: '성함과 연락처는 필수 입력 항목입니다.' },
        { status: 400 }
      );
    }

    // 2. 환경 변수 체크
    // GMAIL_USER와 GMAIL_PASS가 설정되어 있는지 확인합니다.
    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_PASS;

    const emailContent = `
      <h3>[텔컴스 홈페이지 새로운 상담 신청]</h3>
      <p><b>성함:</b> ${name}</p>
      <p><b>연락처:</b> ${phone}</p>
      <p><b>설치 주소:</b> ${address || '입력 안 함'}</p>
      <p><b>희망 상담 시간:</b> ${time}</p>
    `;

    if (!gmailUser || !gmailPass) {
      console.log('--- [이메일 테스트 모드] ---');
      console.log('이메일 환경변수(GMAIL_USER, GMAIL_PASS)가 등록되지 않았습니다.');
      console.log('아래 내용을 사용자 지정 이메일로 전송해야 합니다:');
      console.log(emailContent.replace(/<[^>]*>/g, '\n').trim());
      console.log('---------------------------');

      // 초보자 친화적: 개발 환경에서는 메일 설정이 없어도 성공한 것처럼 처리하여 폼 테스팅이 막히지 않도록 해줍니다.
      return NextResponse.json({
        message: '개발 모드: 상담 정보가 서버 콘솔에 기록되었습니다. (환경변수 설정 시 실제 메일 발송)',
        testMode: true
      });
    }

    // 3. 실제 메일 발송 설정 (Nodemailer)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass, // 구글 앱 비밀번호가 필요합니다.
      },
    });

    const mailOptions = {
      from: gmailUser,
      to: gmailUser, // 신청 접수 이메일 (일단 본인에게 발송)
      subject: `[텔컴스 상담신청] ${name} 고객님의 상담 예약 신청입니다.`,
      html: emailContent,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: '성공적으로 메일이 발송되었습니다.' });

  } catch (error: any) {
    console.error('이메일 전송 중 에러 발생:', error);
    return NextResponse.json(
      { message: '메일 전송 중 에러가 발생했습니다.', error: error.message },
      { status: 500 }
    );
  }
}
