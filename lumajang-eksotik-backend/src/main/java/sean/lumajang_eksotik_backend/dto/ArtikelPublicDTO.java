package sean.lumajang_eksotik_backend.dto;

import sean.lumajang_eksotik_backend.entity.Artikel;

public record ArtikelPublicDTO(
        Long id,
        String title_id,
        String title_en,
        String date_id,
        String date_en,
        String image,
        String summary_id,
        String summary_en,
        String body_id,
        String body_en) {
    public static ArtikelPublicDTO fromEntity(Artikel a) {
        return new ArtikelPublicDTO(
                a.getId(), a.getTitleId(), a.getTitleEn(),
                a.getDateId(), a.getDateEn(), a.getImage(),
                a.getSummaryId(), a.getSummaryEn(), a.getBodyId(), a.getBodyEn());
    }
}