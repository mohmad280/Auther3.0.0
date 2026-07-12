package com.Auther.auther_backend.DTO;

import com.Auther.auther_backend.enums.Gender;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateUserRequest {

    @NotBlank(message = "الاسم الأول بالإنجليزية مطلوب")
    @Size(min = 2, max = 15, message = "الاسم الأول يجب أن يكون بين 2 و 15 حرف")
    private String firstName;

    @NotBlank(message = "اسم الأب بالإنجليزية مطلوب")
    @Size(min = 2, max = 15, message = "اسم الأب يجب أن يكون بين 2 و 15 حرف")
    private String middleName;

    @NotBlank(message = "اسم العائلة بالإنجليزية مطلوب")
    @Size(min = 2, max = 15, message = "اسم العائلة يجب أن يكون بين 2 و 15 حرف")
    private String lastName;

    @NotBlank(message = "الاسم الأول بالعربية مطلوب")
    @Size(min = 2, max = 15, message = "الاسم الأول يجب أن يكون بين 2 و 15 حرف")
    private String firstNameArabic;

    @NotBlank(message = "اسم الأب بالعربية مطلوب")
    @Size(min = 2, max = 15, message = "اسم الأب يجب أن يكون بين 2 و 15 حرف")
    private String middleNameArabic;

    @NotBlank(message = "اسم العائلة بالعربية مطلوب")
    @Size(min = 2, max = 15, message = "اسم العائلة يجب أن يكون بين 2 و 15 حرف")
    private String lastNameArabic;

    @NotBlank(message = "الجنسية مطلوبة")
    private String nationality;

    @Pattern(regexp = "^[0-9]{10}$", message = "الرقم الوطني يجب أن يتكون من 10 أرقام")
    @NotBlank(message = "الرقم الوطني مطلوب")
    private String nationalNumber;

    @NotBlank(message = "اسم الجامعة مطلوب")
    @Size(min = 4, max = 50, message = "اسم الجامعة يجب أن يكون بين 4 و 50 حرف")
    private String nameOfUniversity;

    @NotNull(message = "الجنس مطلوب")
    private Gender gender;

    @NotNull(message = "تاريخ الميلاد مطلوب")
    private LocalDate berthOfDate;

    @NotBlank(message = "التخصص مطلوب")
    private String specialization;

    @NotNull(message = "السنة الأكاديمية مطلوبة")
    private Integer theAcademicYear;

    @Pattern(regexp = "^[0-9]{9,15}$", message = "رقم الهاتف يجب أن يحتوي أرقام فقط (9-15 رقم)")
    @NotBlank(message = "رقم الهاتف مطلوب")
    private String phone;

    @NotBlank(message = "البريد الإلكتروني مطلوب")
    @Email(message = "صيغة البريد الإلكتروني غير صحيحة")
    private String email;

    @NotBlank(message = "كلمة المرور مطلوبة")
    @Size(min = 6, max = 60, message = "كلمة المرور يجب أن تكون 6 أحرف على الأقل")
    private String password;

    @NotBlank(message = "المحافظة / اللواء مطلوب")
    private String location;

    @NotBlank(message = "رابط الصورة الشخصية مطلوب")
    private String imageUrl;

    @NotBlank(message = "رابط إثبات الهوية الجامعية مطلوب")
    private String universityIdUrl;

    @NotBlank(message = "رابط الفيديو التعريفي مطلوب")
    private String videoUrl;

    private String experienceLevel;
    private Boolean participatedBefore;
    private String participationReason;
    private String howDidYouKnow;
}
