#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long prime = 1000000007;
    int n;
    cin >> n;
    vector<string> signs(n);
    for (string& sign : signs) cin >> sign;
    string name;
    cin >> name;

    vector<long long> ways(name.size() + 1);
    ways[0] = 1;
    for (size_t column = 0; column < signs[0].size(); column++) {
        array<long long, 26> counts{};
        for (const string& sign : signs) counts[sign[column] - 'a']++;
        for (size_t i = name.size(); i > 0; i--) {
            ways[i] = (ways[i] + ways[i - 1] * counts[name[i - 1] - 'a']) % prime;
        }
    }
    cout << ways[name.size()] << "\n";
}
