package com.Auther.auther_backend.service;

import com.Auther.auther_backend.enums.Status;

public interface ExportService {

    byte[] exportUsers(Status status, String format);
}
