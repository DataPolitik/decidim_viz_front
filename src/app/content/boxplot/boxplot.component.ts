import { Component, Input, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-boxplot',
  templateUrl: './boxplot.component.html',
  styleUrls: ['./boxplot.component.css']
})
export class BoxplotComponent implements OnInit {

  @Input() dataInput: Array<any> | undefined;
  @Input() name: string | undefined;
  @Input() title: string | undefined;
  @Input() height: number | undefined;
  @Input() width: number | undefined;
  @Input() boxpointsValue: string | boolean | undefined;

  layout: any;
  public data: any | undefined = undefined

  constructor() { }

  ngOnInit(): void {
    if(this.title){
      this.layout = {
        title: {
          text: this.title,
          size: '70px'
        },
        height: this.height,
        width: this.width,
        yaxis: {
          showticklabels: false
        }
      };
    }
    this.data = [{
      y: this.dataInput,
      type: 'box',
      name: this.name,
      boxpoints: this.boxpointsValue,
      // Brand turquoise, with a darker outline of the same hue (see shared/chart-theme.ts).
      fillcolor: 'rgba(19,194,199,0.25)',
      line: { color: '#0b7f83', width: 1.5 },
      marker: { color: '#13c2c7' },
    }]
   }


}
