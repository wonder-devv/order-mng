import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FileService} from '../../../services/file.service';
import {AlertService} from '../../../services/alert.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss'],
})
export class UploadComponent implements OnInit {
  @Input() label = 'Upload your ID';
  @Output() file = new EventEmitter<File>();

  isUpload = false;

  constructor(private fileService: FileService, private alertService: AlertService) { }

  ngOnInit() {
  }

  upload(e) {
    const file: File = e.target.files[0];
    const formData = new FormData();

    if (file.type.slice(0, 5) === 'image'){
      formData.append('files', file);

      this.fileService.upload(formData).subscribe(data => {
        this.file.emit(data);
        this.isUpload = true;
      });
    } else{
      this.alertService.error('images only');
    }
  }
}
