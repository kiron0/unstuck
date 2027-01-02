#include <array>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<array<int, 27>> points(1);
    vector<int> newest(1);
    for (int number = 1; number <= n; number++) {
        string word;
        cin >> word;
        for (size_t cut = 0; cut < word.size(); cut++) {
            int point = 0;
            for (char letter : word.substr(cut) + "`" + word) {
                int next = points[point][letter - '`'];
                if (next == 0) {
                    next = points.size();
                    points[point][letter - '`'] = next;
                    points.push_back({});
                    newest.push_back(0);
                }
                point = next;
                newest[point] = number;
            }
        }
    }
    while (q--) {
        string start, end;
        cin >> start >> end;
        int point = 0;
        for (char letter : end + "`" + start) {
            point = points[point][letter - '`'];
            if (point == 0) break;
        }
        cout << newest[point] << "\n";
    }
}
