import { beforeEach, describe, expect, it, type Mock, vi } from "vitest";
import { db as dbClient, specDossiers } from "@/db";
import { auth } from "@/utils/auth";
import {
  deleteSpecDossier,
  getAllSpecDossiers,
  getSpecDossierById,
  getSpecDossiersByTags,
  saveSpecDossier,
  updateDossierStatus,
} from "../spec-actions";

// The @/db module is fully mocked below; alias the imported client to a
// permissive mock shape so the insert/update/returning mocks type-check.
type MockedDb = Record<string, Mock> & {
  query: Record<string, Record<string, Mock>>;
};
const db = dbClient as unknown as MockedDb;

// Mock database
vi.mock("@/db", () => {
  const mockDb = {
    select: vi.fn().mockReturnThis(),
    from: vi.fn().mockReturnThis(),
    where: vi.fn().mockReturnThis(),
    orderBy: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    values: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    set: vi.fn().mockReturnThis(),
    returning: vi.fn(),
    query: {
      specDossiers: {
        findFirst: vi.fn(),
        findMany: vi.fn(),
      },
    },
  };
  return {
    db: mockDb,
    specDossiers: {
      id: "spec_id_col",
      slug: "spec_slug_col",
      status: "spec_status_col",
      searchTags: "spec_search_tags_col",
    },
  };
});

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

// Mutations now require a signed-in session (requireAuth -> headers() +
// auth.api.getSession). Mock both so the request-scope-only headers() call does
// not throw, and default to an authenticated session for the happy-path tests.
vi.mock("next/headers", () => ({
  headers: vi.fn(() => Promise.resolve(new Headers())),
}));

vi.mock("@/utils/auth", () => ({
  auth: {
    api: {
      getSession: vi.fn(),
    },
  },
}));

describe("spec-actions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Authenticated by default; individual tests override for the unauth path.
    vi.mocked(auth.api.getSession).mockResolvedValue({
      user: { id: "test-admin" },
    } as any);
  });

  describe("saveSpecDossier", () => {
    it("should reject the mutation when there is no session", async () => {
      vi.mocked(auth.api.getSession).mockResolvedValueOnce(null as any);

      const result = await saveSpecDossier({
        make: "Toyota",
        model: "Supra",
        status: "Draft",
        slug: "toyota-supra",
      });

      expect(result.success).toBe(false);
      expect(result.message).toContain("Unauthorized");
      expect(db.insert).not.toHaveBeenCalled();
    });

    it("should fail if live and no slug can be built", async () => {
      const result = await saveSpecDossier({ status: "Active", slug: "" });
      expect(result.success).toBe(false);
      expect(result.message).toContain("needs a URL slug");
    });

    it("builds the slug from the make and model when none is typed", async () => {
      vi.mocked(db.query.specDossiers.findFirst).mockResolvedValue(null as any);
      vi.mocked(db.insert(specDossiers).returning).mockResolvedValue([
        { id: "new-id", slug: "ferrari-430-scuderia" },
      ] as any);

      const result = await saveSpecDossier({
        make: "Ferrari",
        model: "430 Scuderia",
        status: "Active",
        slug: "",
      });

      expect(result.success).toBe(true);
      expect(db.values).toHaveBeenCalledWith(
        expect.objectContaining({ slug: "ferrari-430-scuderia" }),
      );
    });

    it("should insert a new dossier if no _id is provided", async () => {
      const mockSavedDossier = {
        id: "new-spec-id",
        slug: "toyota-supra",
        status: "Draft",
      };
      vi.mocked(db.query.specDossiers.findFirst).mockResolvedValue(null as any);
      vi.mocked(db.insert(specDossiers).returning).mockResolvedValue([
        mockSavedDossier,
      ] as any);

      const result = await saveSpecDossier({
        make: "Toyota",
        model: "Supra",
        status: "Draft",
        slug: "toyota-supra",
      });

      expect(result.success).toBe(true);
      expect(db.insert).toHaveBeenCalled();
    });

    it("should update an existing dossier if _id is provided", async () => {
      const mockSavedDossier = {
        id: "spec-123",
        slug: "toyota-supra",
        status: "Draft",
      };
      vi.mocked(db.query.specDossiers.findFirst).mockResolvedValue(null as any);
      vi.mocked(db.update(specDossiers).returning).mockResolvedValue([
        mockSavedDossier,
      ] as any);

      const result = await saveSpecDossier({
        _id: "spec-123",
        make: "Toyota",
        model: "Supra",
        status: "Draft",
        slug: "toyota-supra",
      });

      expect(result.success).toBe(true);
      expect(db.update).toHaveBeenCalled();
    });

    it("adds a code from the listing's id when the slug is taken", async () => {
      // The base slug is owned by another listing; the first coded one is free.
      vi.mocked(db.query.specDossiers.findFirst)
        .mockResolvedValueOnce({ id: "spec-other" } as any)
        .mockResolvedValueOnce(null as any);
      vi.mocked(db.update(specDossiers).returning).mockResolvedValue([
        { id: "5268281b-1d3e", slug: "toyota-supra-5268" },
      ] as any);

      const result = await saveSpecDossier({
        _id: "5268281b-1d3e",
        make: "Toyota",
        model: "Supra",
        status: "Draft",
        slug: "toyota-supra",
      });

      expect(result.success).toBe(true);
      expect(db.set).toHaveBeenCalledWith(
        expect.objectContaining({ slug: "toyota-supra-5268" }),
      );
    });
  });

  describe("getSpecDossierById", () => {
    it("should retrieve a dossier by ID and serialize it", async () => {
      const mockDossier = { id: "spec-123", make: "Nissan" };
      vi.mocked(db.query.specDossiers.findFirst).mockResolvedValue(
        mockDossier as any,
      );

      const result = await getSpecDossierById("spec-123");
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data._id).toBe("spec-123");
        expect(result.data.make).toBe("Nissan");
      }
    });
  });

  describe("updateDossierStatus", () => {
    it("should update status in DB", async () => {
      const mockDossier = { id: "spec-123", status: "Active" };
      vi.mocked(db.update(specDossiers).returning).mockResolvedValue([
        mockDossier,
      ] as any);
      vi.mocked(db.query.specDossiers.findFirst).mockResolvedValue({
        slug: "toyota-supra",
        audience: "b2c",
        auction: {},
      } as any);

      const result = await updateDossierStatus("spec-123", "Active");
      expect(result.success).toBe(true);
      expect(db.update).toHaveBeenCalled();
    });

    it("refuses a status that is not Draft, Active or Archived", async () => {
      const result = await updateDossierStatus("spec-123", "Sold");
      expect(result.success).toBe(false);
      expect(db.update).not.toHaveBeenCalled();
    });

    it("refuses to make a listing with no slug Active", async () => {
      vi.mocked(db.query.specDossiers.findFirst).mockResolvedValue({
        slug: null,
        audience: "b2c",
        auction: {},
      } as any);
      const result = await updateDossierStatus("spec-123", "Active");
      expect(result.success).toBe(false);
      expect(result.message).toContain("needs a URL slug");
      expect(db.update).not.toHaveBeenCalled();
    });

    it("lets a listing go back to Draft without the live checks", async () => {
      const result = await updateDossierStatus("spec-123", "Draft");
      expect(result.success).toBe(true);
      expect(db.query.specDossiers.findFirst).not.toHaveBeenCalled();
      expect(db.update).toHaveBeenCalled();
    });
  });

  describe("deleteSpecDossier", () => {
    it("should delete dossier from DB", async () => {
      const mockDeleted = { id: "spec-123" };
      vi.mocked(db.delete(specDossiers).where).mockReturnThis();
      vi.mocked(db.returning).mockResolvedValueOnce([mockDeleted] as any);

      const result = await deleteSpecDossier("spec-123");
      expect(result.success).toBe(true);
      expect(db.delete).toHaveBeenCalled();
    });
  });
});
