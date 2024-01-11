using ManageBackend.Services.Gallary.DTO;

namespace ManageBackend.Services.Gallary
{
    public interface IGallaryService
    {
        public Task<List<GallaryBasicDTO>> getAllGallarys();
        public Task<GallaryBasicDTO> GetById(int Id);
        public Task<GallaryBasicDTO> Create(GallaryBasicDTO inputDTO);
        public Task<GallaryBasicDTO> Update(GallaryBasicDTO inputDTO);
        public Task<Boolean> Delete(int id);
    }
}
