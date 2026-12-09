// import { Component, OnInit, computed, inject, signal } from '@angular/core';
// import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
// import { PenggunaApiService, PenggunaItem, PenggunaPayload } from '../../../services/pengguna-api';
// import { ToastService } from '../../../shared/toast';

// @Component({
//   selector: 'app-admin-pengguna',
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: './admin-pengguna.html',
// })
// export class AdminPengguna implements OnInit {
//   private fb = inject(FormBuilder);
//   private api = inject(PenggunaApiService);
//   private toast = inject(ToastService);

//   daftarPengguna = signal<PenggunaItem[]>([]);
//   sedangMemuat = signal<boolean>(true);
//   sedangMenyimpan = signal<boolean>(false);

//   kataKunci = signal<string>('');
//   modalTerbuka = signal<boolean>(false);
//   idEdit = signal<number | null>(null);
//   pesanError = signal<string>('');

//   penggunaTersaring = computed(() => {
//     const q = this.kataKunci().trim().toLowerCase();
//     return this.daftarPengguna().filter(
//       (u) =>
//         !q || u.username.toLowerCase().includes(q) || (u.email ?? '').toLowerCase().includes(q),
//     );
//   });

//   formPengguna = this.fb.nonNullable.group({
//     username: ['', [Validators.required, Validators.minLength(3)]],
//     email: ['', [Validators.required, Validators.email]],
//     password: ['', [Validators.minLength(6)]],
//   });

//   get f() {
//     return this.formPengguna.controls;
//   }

//   ngOnInit(): void {
//     this.muatData();
//   }

//   muatData(): void {
//     this.sedangMemuat.set(true);
//     this.api.semua().subscribe({
//       next: (res) => {
//         this.daftarPengguna.set(res);
//         this.sedangMemuat.set(false);
//       },
//       error: (err) => {
//         console.error('Gagal memuat data pengguna:', err);
//         this.sedangMemuat.set(false);
//         this.toast.error('Gagal memuat daftar akun admin.');
//       },
//     });
//   }

//   bukaModalTambah(): void {
//     this.idEdit.set(null);
//     this.pesanError.set('');
//     this.formPengguna.reset({ username: '', email: '', password: '' });
//     this.f.password.setValidators([Validators.required, Validators.minLength(6)]);
//     this.f.password.updateValueAndValidity();
//     this.modalTerbuka.set(true);
//   }

//   bukaModalEdit(item: PenggunaItem): void {
//     this.idEdit.set(item.id);
//     this.pesanError.set('');
//     this.formPengguna.reset({
//       username: item.username,
//       email: item.email ?? '',
//       password: '',
//     });
//     this.f.password.setValidators([Validators.minLength(6)]);
//     this.f.password.updateValueAndValidity();
//     this.modalTerbuka.set(true);
//   }

//   tutupModal(): void {
//     if (this.sedangMenyimpan()) return;
//     this.modalTerbuka.set(false);
//   }

//   simpanPengguna(): void {
//     if (this.formPengguna.invalid) {
//       this.formPengguna.markAllAsTouched();
//       this.toast.error('Periksa kembali isian username, email, atau password.');
//       return;
//     }

//     const v = this.formPengguna.getRawValue();
//     const payload: PenggunaPayload = {
//       username: v.username.trim(),
//       email: v.email.trim().toLowerCase(),
//       ...(v.password.trim() ? { password: v.password } : {}),
//     };

//     const editId = this.idEdit();
//     const request$ = editId ? this.api.ubah(editId, payload) : this.api.tambah(payload);

//     this.sedangMenyimpan.set(true);
//     this.pesanError.set('');

//     request$.subscribe({
//       next: () => {
//         this.sedangMenyimpan.set(false);
//         this.modalTerbuka.set(false);
//         this.muatData();
//         this.toast.sukses(
//           editId
//             ? `Akun admin "${payload.username}" berhasil diperbarui!`
//             : `Akun admin "${payload.username}" berhasil ditambahkan!`,
//         );
//       },
//       error: (err: any) => {
//         this.sedangMenyimpan.set(false);
//         const msg = err?.error?.message || 'Gagal menyimpan data pengguna.';
//         this.pesanError.set(msg);
//         this.toast.error(msg);
//       },
//     });
//   }

//   hapusPengguna(item: PenggunaItem): void {
//     if (!confirm(`Yakin ingin menghapus akun admin "${item.username}"?`)) return;

//     this.api.hapus(item.id).subscribe({
//       next: () => {
//         this.muatData();
//         this.toast.sukses(`Akun "${item.username}" berhasil dihapus.`);
//       },
//       error: (err: any) => {
//         const msg = err?.error?.message || 'Gagal menghapus akun admin.';
//         this.toast.error(msg);
//       },
//     });
//   }
// }

// export { AdminPengguna as AdminPenggunaComponent, AdminPengguna as Pengguna };
