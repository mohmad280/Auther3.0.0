package com.Auther.auther_backend.util;

import com.Auther.auther_backend.entity.User;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.ByteArrayOutputStream;
import java.util.List;

public class ExcelExport {

    public static byte[] exportUsersToExcel(List<User> users) {

        try(Workbook workbook = new XSSFWorkbook()) {

            Sheet sheet = workbook.createSheet("Users");

            //Header
            Row header = sheet.createRow(0);

            header.createCell(0).setCellValue("ID");
            header.createCell(1).setCellValue("Full Name");
            header.createCell(2).setCellValue("Arabic Name");
            header.createCell(3).setCellValue("Nationality");
            header.createCell(4).setCellValue("University");
            header.createCell(5).setCellValue("Specialization");
            header.createCell(6).setCellValue("Academic Year");
            header.createCell(7).setCellValue("Phone");
            header.createCell(8).setCellValue("Email");
            header.createCell(9).setCellValue("Gender");
            header.createCell(10).setCellValue("Status");
            header.createCell(11).setCellValue("Created At");

            // Data
            int rowIndex = 1;

            for (User user : users) {

                Row row = sheet.createRow(rowIndex++);

                row.createCell(0)
                        .setCellValue(user.getId());

                row.createCell(1)
                        .setCellValue(
                                user.getFirstName()
                                        + " "
                                        + user.getMiddleName()
                                        + " "
                                        + user.getLastName()
                        );

                row.createCell(2)
                        .setCellValue(
                                user.getFirstNameArabic()
                                        + " "
                                        + user.getMiddleNameArabic()
                                        + " "
                                        + user.getLastNameArabic()
                        );

                row.createCell(3)
                        .setCellValue(user.getNationality());


                row.createCell(4)
                        .setCellValue(user.getNameOfUniversity());


                row.createCell(5)
                        .setCellValue(user.getSpecialization());


                row.createCell(6)
                        .setCellValue(
                                user.getTheAcademicYear()
                        );


                row.createCell(7)
                        .setCellValue(user.getPhone());


                row.createCell(8)
                        .setCellValue(user.getEmail());


                row.createCell(9)
                        .setCellValue(
                                user.getGender() != null ?
                                        user.getGender().name()
                                        :
                                        ""
                        );


                row.createCell(10)
                        .setCellValue(
                                user.getStatus() != null ?
                                        user.getStatus().name()
                                        :
                                        ""
                        );


                row.createCell(11)
                        .setCellValue(
                                user.getCreatedAt() != null ?
                                        user.getCreatedAt().toString()
                                        :
                                        ""
                        );
            }


            // Auto size columns
            for (int i = 0; i < 12; i++) {
                sheet.autoSizeColumn(i);
            }

            ByteArrayOutputStream outputStream =
                    new ByteArrayOutputStream();

            workbook.write(outputStream);


            return outputStream.toByteArray();


        } catch (Exception e) {

            throw new RuntimeException(
                    "Error creating Excel file",
                    e
            );

        }
    }
}
