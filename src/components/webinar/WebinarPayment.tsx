type WebinarPaymentProps = {
  data?: {
    payment?: {
      bankName?: string;
      accountNumber?: string;
      accountHolder?: string;
    };
  };
};

export default function WebinarPayment({ data }: WebinarPaymentProps) {
  const payment = data?.payment;

  const bankName = payment?.bankName;
  const accountNumber = payment?.accountNumber;
  const accountHolder = payment?.accountHolder;

  if (!bankName || !accountNumber || !accountHolder) return (
    <section id="payment" className="px-6 py-16"><div className="orion-empty mx-auto max-w-4xl"><h2>Informasi pembayaran</h2><p>Detail rekening belum tersedia dari panitia. Konfirmasi melalui kontak resmi sebelum melakukan pembayaran.</p><a href="#contact" className="orion-btn orion-btn-primary">Hubungi panitia</a></div></section>
  );

  return (
    <section
      id="payment"
      className="relative overflow-hidden px-6 py-32"
    >
      <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-rose-500/10 blur-[200px]" />

      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="mb-4 uppercase tracking-[0.3em] text-orange-400">
            Payment
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Rekening Pembayaran
          </h2>
        </div>

        <div className="mt-16 rounded-[40px] border border-orange-500/20 bg-white/5 p-8 text-center backdrop-blur-xl md:p-12">
          <h3 className="text-3xl font-bold text-orange-400">{bankName}</h3>

          <p className="mt-8 break-all text-3xl font-black md:text-5xl">
            {accountNumber}
          </p>

          <p className="mt-6 text-lg text-gray-300 md:text-xl">
            A.N. {accountHolder}
          </p>
        </div>
      </div>
    </section>
  );
}