#include <iostream>
#include <set>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long wanted;
    cin >> n >> wanted;
    set<long long> seen = {0};
    long long total = 0;
    int pages = 0;
    for (int i = 0; i < n; i++) {
        long long metres;
        cin >> metres;
        total += metres;
        if (seen.count(total - wanted)) {
            pages++;
            seen.clear();
        }
        seen.insert(total);
    }
    cout << pages << "\n";
}
