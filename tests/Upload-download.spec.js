const {test, expect} = require('@playwright/test');
const ExcelJs = require('exceljs');

async function WriteExcel(searchText,replaceText,change,Filepath)
{    
const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(Filepath);
const worksheet =workbook.getWorksheet('Sheet1');

const output= await ReadExcel(worksheet,searchText);
const cell = worksheet.getCell(output.row,output.column+change.ColChange);
cell.value=replaceText;
await workbook.xlsx.writeFile(Filepath);

}

async function ReadExcel(worksheet,searchText)
{
    let output={row:-1,column:-1};
    worksheet.eachRow((row,rowNumber) =>
{
     row.eachCell((cell,colNumber) =>
    {
        if(cell.value===searchText)
        {
        output.row=rowNumber;
        output.column=colNumber;
        }
    })
})
return output;
}
//WriteExcel("Mango",350,{rowChange:0,ColChange:2},"C:/Users/admin/Downloads/download.xlsx");
test('Upload-Download',async ({page})=>
{
const updatedValue= "350";
await page.goto("https://rahulshettyacademy.com/upload-download-test/");
const downloadPromise = page.waitForEvent('download');
await page.getByRole('button', {name: 'Download'}).click();
await downloadPromise;
WriteExcel("Mango",updatedValue,{rowChange:0,ColChange:2},"C:/Users/admin/Downloads/download.xlsx");
await page.locator("[id='fileinput']").click();
await page.locator("[id='fileinput']").setInputFiles("C:/Users/admin/Downloads/download.xlsx");
await expect(page.locator("[id='cell-4-undefined']").nth(0)).toContainText(updatedValue);

})
