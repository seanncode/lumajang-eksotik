package sean.lumajang_eksotik_backend.dto;

import sean.lumajang_eksotik_backend.entity.Destinasi;
import sean.lumajang_eksotik_backend.entity.UlasanDestinasi;
import java.util.List;

public record DestinasiPublicDTO(
        Long id,
        String name,
        String category,
        String status,
        String kecamatan,
        String difficulty,
        String location,
        String distance,
        String ticket,
        String hours,
        Double rating,
        List<Double> coords,
        String mapsUrl,
        String image,
        List<String> gallery,
        String desc_id,
        String desc_en,
        List<String> facilities,
        List<ReviewDTO> reviews) {
    public record ReviewDTO(String author, String comment) {
        public static ReviewDTO from(UlasanDestinasi u) {
            return new ReviewDTO(u.getAuthor(), u.getComment());
        }
    }

    public static DestinasiPublicDTO fromEntity(Destinasi d) {
        double lat = d.getLat() != null ? d.getLat() : -8.135;
        double lng = d.getLng() != null ? d.getLng() : 113.02;
        String defaultImg = "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1000&q=80";
        String img = (d.getImage() != null && !d.getImage().isBlank()) ? d.getImage() : defaultImg;
        String maps = (d.getMapsUrl() != null && !d.getMapsUrl().isBlank())
                ? d.getMapsUrl()
                : "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lng;

        return new DestinasiPublicDTO(
                d.getId(),
                d.getNama(),
                d.getKategori(),
                d.getStatus() != null ? d.getStatus() : "Publik",
                d.getKecamatan(),
                d.getKesulitan() != null ? d.getKesulitan() : "Mudah",
                d.getLokasi() != null ? d.getLokasi() : "Kec. " + d.getKecamatan() + ", Lumajang",
                d.getJarak() != null ? d.getJarak() : "-",
                d.getTiket() != null ? d.getTiket() : "-",
                d.getJamOperasional() != null ? d.getJamOperasional() : "07.00 - 17.00 WIB",
                d.getRating() != null ? d.getRating() : 4.5,
                List.of(lat, lng),
                maps,
                img,
                (d.getGallery() != null && !d.getGallery().isEmpty()) ? d.getGallery() : List.of(img),
                d.getDeskripsi() != null ? d.getDeskripsi() : "",
                (d.getDescEn() != null && !d.getDescEn().isBlank()) ? d.getDescEn() : d.getDeskripsi(),
                d.getFacilities() != null ? d.getFacilities() : List.of(),
                d.getReviews().stream().map(ReviewDTO::from).toList());
    }
}