package com.Auther.auther_backend.controller;

import com.Auther.auther_backend.enums.Status;
import com.Auther.auther_backend.service.ExportService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class ExportController {

    private final ExportService exportService;

    // DO not forget set this api in Security Config file


    @GetMapping("/export")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<byte[]> exportUsers(
            @RequestParam(required = false)Status status,
            @RequestParam(defaultValue = "excel") String format
            ) {


        byte[] file = exportService.exportUsers(status, format);

        String extension = format.equalsIgnoreCase("pdf") ? "pdf" : "xlsx";

        String fileName = "user-export." + extension;


        MediaType mediaType =
                format.equalsIgnoreCase("pdf")
                        ?
                        MediaType.APPLICATION_PDF
                        :
                        MediaType.APPLICATION_OCTET_STREAM;

        return ResponseEntity.ok()

                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename="
                                + fileName
                )

                .contentType(mediaType)

                .body(file);

    }
}
