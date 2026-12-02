package sean.lumajang_eksotik_backend.dto;

import sean.lumajang_eksotik_backend.entity.Penginapan;
import java.util.List;

public record PenginapanPublicDTO(
        Long id,
        String name,
        String area,
        String near,
        String price,
        String image,
        String desc_id,
        String desc_en,
        List<Double> coords,
        String mapsUrl) {
    public static PenginapanPublicDTO fromEntity(Penginapan p) {
        return new PenginapanPublicDTO(
                p.getId(), p.getName(), p.getArea(), p.getNear(), p.getPrice(),
                p.getImage(), p.getDescId(), p.getDescEn(),
                List.of(p.getLat() != null ? p.getLat() : -8.135, p.getLng() != null ? p.getLng() : 113.02),
                p.getMapsUrl());
    }
}