import { Meteor } from 'meteor/meteor';
import { AppDataSource } from '../../db/connection';
import { Translation } from '../../db/models';

Meteor.methods({
  async 'translate'(token: string): Promise<string> {
    console.log(`Translating: ${token}`);
    
    try {
      if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
      }
      
      const translation = await Translation.findOne({
        where: { token: token }
      });
      
      const result = translation?.translation || token;
      console.log(`Translation result: ${result}`);
      return result;
    } catch (error) {
      console.error('Translation error:', error);
      return token;
    }
  }
});