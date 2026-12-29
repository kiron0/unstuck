#include <bits/stdc++.h>
using namespace std;

long long orders(const map<char, int>& letters) {
    long long result = 1;
    int size = 0;
    for (auto [letter, amount] : letters) {
        for (int i = 1; i <= amount; i++) result = (long long)((__int128)result * ++size / i);
    }
    return result;
}

int main() {
    string word;
    long long k;
    cin >> word >> k;
    map<char, int> letters;
    for (char letter : word) letters[letter]++;

    long long place = 1;
    auto hand = letters;
    for (char real : word) {
        for (auto& [letter, amount] : hand) {
            if (letter >= real) break;
            if (!amount) continue;
            amount--;
            place += orders(hand);
            amount++;
        }
        hand[real]--;
    }

    string found;
    while (found.size() < word.size()) {
        for (auto& [letter, amount] : letters) {
            if (!amount) continue;
            amount--;
            long long block = orders(letters);
            if (k <= block) {
                found += letter;
                break;
            }
            k -= block;
            amount++;
        }
    }
    cout << place << '\n' << found << '\n';
}
