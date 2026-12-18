import config from "../config/config";
import { Client, ID, Databases, Storage, Query } from 'appwrite';

export class Service {
    client = new Client();
    databases;
    bucket;
    constructor() {
        this.client
            .setEndpoint(config.appwriturl)
            .setProject(config.appwritProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }
    async createPost({ tittle, content, status, image, userId, slug }) {
        try {
            return await this.databases.createDocument(
                config.appwritDatabaseId,
                config.appwritCollectionId,
                ID.unique(),
                {
                    tittle,
                    content,
                    image,
                    status,
                    slug,
                    userId
                }
            )

        } catch (error) {
            console.log("Appwrite Service :: createPost :: error", error);

        }

    }
    async updatePost(documentId, { tittle, content, status, image, slug }) {
        try {
            return await this.databases.updateDocument(
                config.appwritDatabaseId,
                config.appwritCollectionId,
                documentId,
                {
                    tittle,
                    content,
                    image,
                    status,
                    slug,

                }
            )
        } catch (error) {
            console.log("Appwrite Service :: createPost :: error", error);
        }
    }
    async deletePost(documentId) {
        try {
            await this.databases.deleteDocument(
                config.appwritDatabaseId,
                config.appwritCollectionId,
                documentId,
            )
            return true;
        } catch (error) {
            console.log("Appwrite Service :: deletePost :: error", error);
            return false;
        }
    }
    async getPost(documentId) {
        try {
            return await this.databases.getDocument(
                config.appwritDatabaseId,
                config.appwritCollectionId,
                documentId,
            )
        } catch (error) {
            console.log("Appwrite Service :: getPost :: error", error);
            return false;
        }
    }
    async getPost() {
        try {
            return await this.databases.listDocuments(
                config.appwritDatabaseId,
                config.appwritCollectionId,
                [
                Query.equal('status', "Active"),
                ]
            )
        } catch (error) {
            console.log("Appwrite Service :: getPost :: error", error);
            return false;
        }
    }
    //upload file
    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                config.appwritBucketId,
                ID.unique(),
                file
            )
            
        } catch (error) {
            console.log("Appwrite Service :: uploadFile ::error", error);
            return false 
        }
    }
    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                config.appwritBucketId,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite Service :: deleteFile ::error", error);
            return false 
        }
    }

    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            config.appwritBucketId,
            fileId
        )
    }
}

const service = new Service()
export default service