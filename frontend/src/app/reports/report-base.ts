export class ReportBase {
    protected async getBase64FromUrl(url: string) {
        var res = await fetch(url);
        var blob = await res.blob();    
    
        return new Promise((resolve, reject) => {
          var reader = new FileReader();
          reader.addEventListener("load", function () {
            resolve(reader.result);
          }, false);
    
          reader.onerror = () => {
            return reject(this);
          };
          reader.readAsDataURL(blob);
        })
    }
}