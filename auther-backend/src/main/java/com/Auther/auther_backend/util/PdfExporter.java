package com.Auther.auther_backend.util;

import com.Auther.auther_backend.entity.User;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import java.io.ByteArrayOutputStream;
import java.util.List;

public class PdfExporter {


    public static byte[] exportUsersToPdf(List<User> users) {


        try {


            ByteArrayOutputStream outputStream =
                    new ByteArrayOutputStream();


            Document document = new Document();


            PdfWriter.getInstance(
                    document,
                    outputStream
            );


            document.open();


            // Title
            Font titleFont = new Font(
                    Font.HELVETICA,
                    18,
                    Font.BOLD
            );


            Paragraph title =
                    new Paragraph(
                            "Users Report",
                            titleFont
                    );


            title.setAlignment(
                    Paragraph.ALIGN_CENTER
            );


            document.add(title);

            document.add(
                    new Paragraph(" ")
            );


            // Table
            PdfPTable table =
                    new PdfPTable(6);


            table.addCell("ID");
            table.addCell("Name");
            table.addCell("University");
            table.addCell("Phone");
            table.addCell("Email");
            table.addCell("Status");



            for (User user : users) {


                table.addCell(
                        String.valueOf(
                                user.getId()
                        )
                );


                table.addCell(
                        user.getFirstName()
                                + " "
                                + user.getLastName()
                );


                table.addCell(
                        user.getNameOfUniversity()
                );


                table.addCell(
                        user.getPhone()
                );


                table.addCell(
                        user.getEmail()
                );


                table.addCell(
                        user.getStatus() != null ?
                                user.getStatus().name()
                                :
                                ""
                );

            }



            document.add(table);


            document.close();


            return outputStream.toByteArray();



        } catch (Exception e) {


            throw new RuntimeException(
                    "Error creating PDF file",
                    e
            );

        }

    }

}