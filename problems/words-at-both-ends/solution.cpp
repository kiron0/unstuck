#include <iostream>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long, int> points;
    vector<int> endings{0};
    long long pairs = 0;
    string word;
    for (int i = 0; i < n; i++) {
        cin >> word;
        long long point = 0;
        for (size_t k = 0; k < word.size(); k++) {
            long long step = (point * 26 + word[k] - 'a') * 26 + word[word.size() - 1 - k] - 'a';
            auto [place, added] = points.try_emplace(step, endings.size());
            if (added) endings.push_back(0);
            point = place->second;
            pairs += endings[point];
        }
        endings[point]++;
    }
    cout << pairs << "\n";
}
