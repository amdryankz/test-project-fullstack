import { PrismaClient, Prisma } from "../generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
})

const prisma = new PrismaClient({
  adapter,
});

const scoringData: Prisma.GroupCreateInput[] = [
  {
    name: "INFORMASI 1",
    weight: 5,
    groupItems: {
      create: [
        {
          name: "Umur Pemohon",
          weight: 30,
          groupItemOptions: {
            create: [
              { name: "56 - 65 Tahun", weight: 25 },
              { name: "21 - 30 Tahun", weight: 50 },
              { name: "31 - 45 Tahun", weight: 100 },
              { name: "46 - 55 Tahun", weight: 75 },
            ]
          }
        },
        {
          name: "Umur Pemohon + Tenor",
          weight: 10,
          groupItemOptions: {
            create: [
              { name: "Diatas Ketentuan", weight: 25 },
              { name: "Dibawah Ketentuan", weight: 100 },
            ]
          }
        },
        {
          name: "Status Perkawinan",
          weight: 40,
          groupItemOptions: {
            create: [
              { name: "Belum Kawin dengan > 2 tanggungan", weight: 25 },
              { name: "Belum Kawin dengan <= 2 tanggungan", weight: 45 },
              { name: "Belum Kawin dengan 0 tanggungan", weight: 65 },
              { name: "Kawin dengan > 2 tanggungan", weight: 85 },
              { name: "Kawin dengan <= 2 tanggungan", weight: 100 },
            ]
          }
        },
        {
          name: "Pendidikan",
          weight: 20,
          groupItemOptions: {
            create: [
              { name: "SMA atau dibawahnya", weight: 25 },
              { name: "D1, D2, D3, D4", weight: 50 },
              { name: "S1", weight: 75 },
              { name: "Master atau diatasnya (S2, S3)", weight: 100 },
            ]
          }
        }
      ]
    }
  },
  {
    name: "INFORMASI 2",
    weight: 5,
    groupItems: {
      create: [
        {
          name: "Alamat tempat tinggal",
          weight: 40,
          groupItemOptions: {
            create: [
              { name: "Tidak sesuai dengan data Bank", weight: 25 },
              { name: "Sesuai dengan data Bank", weight: 100 },
            ]
          }
        },
        {
          name: "Kepemilikan tempat tinggal",
          weight: 30,
          groupItemOptions: {
            create: [
              { name: "Lain-lain", weight: 25 },
              { name: "Sewa / Kontrak", weight: 50 },
              { name: "Milik sendiri masih diangsur", weight: 75 },
              { name: "Milik sendiri", weight: 100 },
            ]
          }
        },
        {
          name: "Lama menempati",
          weight: 30,
          groupItemOptions: {
            create: [
              { name: "<= 2 tahun", weight: 25 },
              { name: "> 2 - 5 tahun", weight: 50 },
              { name: "> 5 - 8 tahun", weight: 75 },
              { name: "> 8 tahun", weight: 100 },
            ]
          }
        }
      ]
    }
  },
  {
    name: "INFORMASI 3",
    weight: 20,
    groupItems: {
      create: [
        {
          name: "Kategori Perusahaan",
          weight: 20,
          groupItemOptions: {
            create: [
              { name: "Lembaga Departemen", weight: 100 },
              { name: "BUMD", weight: 25 },
              { name: "SWASTA tidak punya rating", weight: 100 },
              { name: "SWASTA dengan rating", weight: 25 },
              { name: "SWASTA Kategori I", weight: 75 },
              { name: "SWASTA Kategori II", weight: 50 },
              { name: "SWASTA Kategori III", weight: 0 },
            ]
          }
        },
        {
          name: "Jabatan",
          weight: 20,
          groupItemOptions: {
            create: [
              { name: "Staff", weight: 25 },
              { name: "Direktur", weight: 75 },
              { name: "Komisaris", weight: 100 },
            ]
          }
        },
        {
          name: "Lama bekerja",
          weight: 20,
          groupItemOptions: {
            create: [
              { name: "<= 2 Tahun", weight: 0 },
              { name: "> 2 - 5 Tahun", weight: 25 },
              { name: "> 5 - 10 Tahun", weight: 75 },
              { name: "> 10 Tahun", weight: 100 },
            ]
          }
        },
        {
          name: "Pendapatan THP",
          weight: 40,
          groupItemOptions: {
            create: [
              { name: "<= Rp 10 juta", weight: 25 },
              { name: "> Rp 10 - Rp 25 juta", weight: 50 },
              { name: "> Rp 25 - Rp 50 juta", weight: 75 },
              { name: "> Rp 50 juta", weight: 100 },
            ]
          }
        }
      ]
    }
  },
  {
    name: "INFORMASI 4",
    weight: 15,
    groupItems: {
      create: [
        {
          name: "Rekening Bank",
          weight: 10,
          groupItemOptions: {
            create: [
              { name: "Tidak ada", weight: 25 },
              { name: "Tabungan", weight: 50 },
              { name: "Giro", weight: 75 },
              { name: "Tabungan/Giro + Deposito", weight: 100 },
            ]
          }
        },
        {
          name: "Rata-rata saldo per bulannya",
          weight: 15,
          groupItemOptions: {
            create: [
              { name: "<= Rp 10 juta", weight: 25 },
              { name: "Rp 10 - Rp 25 juta", weight: 50 },
              { name: "Rp 25 - Rp 50 juta", weight: 75 },
              { name: "> Rp 50 juta", weight: 100 },
            ]
          }
        },
        {
          name: "Track record pembayaran angsuran",
          weight: 15,
          groupItemOptions: {
            create: [
              { name: "Peminjam baru", weight: 25 },
              { name: "Angsuran terlambat tapi lancar", weight: 50 },
              { name: "Angsuran tepat waktu", weight: 100 },
            ]
          }
        },
        {
          name: "Track Data SLIK",
          weight: 40,
          groupItemOptions: {
            create: [
              { name: "Kolektibilitas 3 sd 5", weight: 0 },
              { name: "Ada tunggakan < 3 bulan", weight: 50 },
              { name: "Tidak ada fasilitas", weight: 75 },
              { name: "Lancar", weight: 100 },
            ]
          }
        },
        {
          name: "Kepemilikan Kartu Kredit",
          weight: 20,
          groupItemOptions: {
            create: [
              { name: "Tidak Ada", weight: 25 },
              { name: "Basic", weight: 50 },
              { name: "Gold", weight: 75 },
              { name: "Platinum atau diatasnya", weight: 100 },
            ]
          }
        }
      ]
    }
  },
  {
    name: "INFORMASI 5",
    weight: 30,
    groupItems: {
      create: [
        {
          name: "Tenor",
          weight: 25,
          groupItemOptions: {
            create: [
              { name: "> 15 Tahun", weight: 25 },
              { name: "> 10 - 15 Tahun", weight: 50 },
              { name: "> 5 - 10 Tahun", weight: 75 },
              { name: "<= 5 Tahun", weight: 100 },
            ]
          }
        },
        {
          name: "Debt Service Ratio",
          weight: 75,
          groupItemOptions: {
            create: [
              { name: "> 50%", weight: 0 },
              { name: "> 40 - 50%", weight: 50 },
              { name: "> 30 - 40%", weight: 75 },
              { name: "<= 30%", weight: 100 },
            ]
          }
        }
      ]
    }
  },
  {
    name: "INFORMASI 6",
    weight: 25,
    groupItems: {
      create: [
        {
          name: "Hasil Appraisal",
          weight: 10,
          groupItemOptions: {
            create: [
              { name: "Tidak Direkomendasikan", weight: 0 },
              { name: "Marketable", weight: 100 },
            ]
          }
        },
        {
          name: "Luas Bangunan",
          weight: 20,
          groupItemOptions: {
            create: [
              { name: "> 200 M2", weight: 25 },
              { name: "> 100 - 200 M2", weight: 50 },
              { name: "> 45 - 100 M2", weight: 75 },
              { name: "<= 45 M2", weight: 100 },
            ]
          }
        },
        {
          name: "Tujuan dari Pembiayaan",
          weight: 10,
          groupItemOptions: {
            create: [
              { name: "Lain-Lain", weight: 25 },
              { name: "Disewakan/Investasi", weight: 50 },
              { name: "Renovasi", weight: 75 },
              { name: "Pertama & Ditempati Sendiri", weight: 100 },
            ]
          }
        },
        {
          name: "LTV",
          weight: 60,
          groupItemOptions: {
            create: [
              { name: "LTV > 90%", weight: 25 },
              { name: "LTV > 80%", weight: 50 },
              { name: "LTV > 70%", weight: 75 },
              { name: "LTV <= 70%", weight: 100 },
              { name: "LTV > 100%", weight: 0 },
            ]
          }
        }
      ]
    }
  }
];

export async function main() {
  try {
    console.log("Start seeding");

    await prisma.group.deleteMany()

    for (const group of scoringData) {
      await prisma.group.create({ data: group });
    }

    console.log("Seeding completed");
  } catch (e) {
    console.error(e);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main()