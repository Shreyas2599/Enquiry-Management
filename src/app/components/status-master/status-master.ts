import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Status } from '../../services/status';
import { API_RESPONSE } from '../../model/common.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-status-master',
  styleUrl: './status-master.css',
  templateUrl: './status-master.html',
})
export class StatusMaster {

  statusForm!: FormGroup;
  statusService = inject(Status);
  initializeForm() {
    this.statusForm = new FormGroup({
      statusId: new FormControl(0),
      statusName: new FormControl(''),
      isActive: new FormControl(false)
    });
  }

  getAllStatus() {
    this.statusService.getAllStatus().subscribe({
      next: (res: API_RESPONSE) => {
        console.log('Status List:', res.data);
      },
      error: (error) => {
        console.error('Error fetching status:', error);
      }
    });
  }

  ngOnInit() {
    this.initializeForm();
    this.getAllStatus();
  }

  saveStatus() {
    const statusData = this.statusForm.value;
    this.statusService.saveStatus(statusData).subscribe({
      next: (res: API_RESPONSE) => {
        if (res.result) {
          alert('Status saved successfully!');
          this.statusForm.reset({ statusId: 0, statusName: '', isActive: false });
        } else {
          alert(res.message || 'Failed to save status.');
        }
      },
      error: (error) => {
        console.error('Error saving status:', error);
      }
    });     
  }
}
