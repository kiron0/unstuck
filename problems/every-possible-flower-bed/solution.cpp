#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    cin >> h >> w;
    vector<long long> heights(w);
    long long beds = 0;
    for (int r = 0; r < h; r++) {
        string row;
        cin >> row;
        vector<pair<long long, long long>> groups;
        long long sum = 0;
        for (int i = 0; i < w; i++) {
            heights[i] = row[i] == '.' ? heights[i] + 1 : 0;
            long long columns = 1;
            while (!groups.empty() && groups.back().first >= heights[i]) {
                columns += groups.back().second;
                sum -= groups.back().first * groups.back().second;
                groups.pop_back();
            }
            groups.push_back({heights[i], columns});
            sum += heights[i] * columns;
            beds += sum;
        }
    }
    cout << beds << "\n";
}
